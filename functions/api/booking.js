// Saves a booking inquiry from /bookwithme/ into the D1 database bound as DB.
const fields = ['name', 'contact', 'event_date', 'start_time', 'location'];
const reply = (status, body) => Response.json(body, { status });

export async function onRequestPost({ request, env }) {
  if (Number(request.headers.get('content-length') || 0) > 10000) return reply(413, { ok: false });
  let form;
  try { form = await request.formData(); } catch { return reply(400, { ok: false }); }
  const text = (key, max = 200) => String(form.get(key) ?? '').trim().slice(0, max);

  // Hidden field that only bots fill in: answer as if it worked and save nothing.
  if (text('bot-field')) return reply(200, { ok: true });

  const budget = Number(text('budget'));
  const minutes = Number(text('set_length_minutes'));
  if (fields.some(key => !text(key))
    || !/^\d{4}-\d{2}-\d{2}$/.test(text('event_date'))
    || !/^\d{2}:\d{2}$/.test(text('start_time'))
    || !Number.isInteger(budget) || budget < 61 || budget > 1000000
    || !Number.isInteger(minutes) || minutes < 61 || minutes > 1000000) {
    return reply(400, { ok: false });
  }

  await env.DB.prepare(
    `INSERT INTO bookings (name, contact, event_date, start_time, budget, set_length_minutes, location,
       san_diego_raise, speakers, media_crew, parking_available)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  ).bind(
    text('name'), text('contact'), text('event_date'), text('start_time'), budget, minutes, text('location', 500),
    text('san_diego_raise'), text('speakers', 3), text('media_crew', 3), text('parking_available', 3) || 'No'
  ).run();
  return reply(200, { ok: true });
}
