import { useState } from 'react';
import dayjs, { type Dayjs } from 'dayjs';

import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { TimePicker } from '@mui/x-date-pickers/TimePicker';
import { DateTimePicker } from '@mui/x-date-pickers/DateTimePicker';
import { DateField } from '@mui/x-date-pickers/DateField';
import { DateCalendar } from '@mui/x-date-pickers/DateCalendar';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { Section, Demo } from '../components/Section';

/**
 * DATE & TIME PICKERS (MUI X, paquete @mui/x-date-pickers) — Community (MIT).
 * REQUISITO: estar dentro de <LocalizationProvider dateAdapter={AdapterDayjs}>
 * (lo pusimos en App.tsx). El adaptador (dayjs) define el tipo de valor: Dayjs.
 *
 * El Range Picker (rango de fechas) es Pro/Premium, no entra en Community.
 */

export function PickersSection() {
  const [date, setDate] = useState<Dayjs | null>(dayjs());
  const [time, setTime] = useState<Dayjs | null>(dayjs());
  const [dateTime, setDateTime] = useState<Dayjs | null>(dayjs());
  const [calendar, setCalendar] = useState<Dayjs | null>(dayjs());

  return (
    <Section
      title="Date & Time Pickers"
      description="Selección de fechas y horas con teclado o calendario. El valor es un objeto
        Dayjs (no un Date nativo) porque elegimos AdapterDayjs. Son controlados:
        value + onChange con useState<Dayjs | null>."
    >
      <Demo title="DatePicker" hint="value es Dayjs|null. format cambia cómo se muestra/edita la fecha.">
        <DatePicker label="Fecha" value={date} onChange={setDate} format="DD/MM/YYYY" />
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          Valor: {date ? date.format('YYYY-MM-DD') : '—'}
        </Typography>
      </Demo>

      <Demo title="TimePicker y DateTimePicker" hint="Mismo patrón; DateTimePicker combina ambos en un solo control.">
        <TimePicker label="Hora" value={time} onChange={setTime} />
        <DateTimePicker label="Fecha y hora" value={dateTime} onChange={setDateTime} />
      </Demo>

      <Demo
        title="Restricciones y tamaño"
        hint="disablePast, minDate/maxDate validan el rango. slotProps llega al TextField interno (p.ej. size)."
      >
        <DatePicker
          label="Solo futuro"
          disablePast
          slotProps={{ textField: { size: 'small', helperText: 'No admite fechas pasadas' } }}
        />
        <DatePicker
          label="Próximos 30 días"
          minDate={dayjs()}
          maxDate={dayjs().add(30, 'day')}
          slotProps={{ textField: { size: 'small' } }}
        />
      </Demo>

      <Demo title="DateField (solo teclado, sin calendario)" hint="Edición por secciones (día/mes/año) con flechas; sin popup de calendario.">
        <DateField label="Escribe la fecha" defaultValue={dayjs()} format="DD/MM/YYYY" />
      </Demo>

      <Demo title="DateCalendar (calendario inline)" hint="El calendario embebido, sin input. Útil para vistas tipo dashboard.">
        <Box sx={{ border: 1, borderColor: 'divider', borderRadius: 2 }}>
          <DateCalendar value={calendar} onChange={setCalendar} />
        </Box>
      </Demo>
    </Section>
  );
}
