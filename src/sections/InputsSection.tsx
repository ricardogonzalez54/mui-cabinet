import { useState } from 'react';
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import InputAdornment from '@mui/material/InputAdornment';
import MenuItem from '@mui/material/MenuItem';
import Checkbox from '@mui/material/Checkbox';
import Radio from '@mui/material/Radio';
import RadioGroup from '@mui/material/RadioGroup';
import Switch from '@mui/material/Switch';
import Slider from '@mui/material/Slider';
import Autocomplete from '@mui/material/Autocomplete';
import FormControl from '@mui/material/FormControl';
import FormLabel from '@mui/material/FormLabel';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormGroup from '@mui/material/FormGroup';
import SearchIcon from '@mui/icons-material/Search';
import { Section, Demo } from '../components/Section';

const COUNTRIES = ['Chile', 'Argentina', 'Perú', 'Colombia', 'México', 'España'];

export function InputsSection() {
  const [name, setName] = useState('');
  const [role, setRole] = useState('dev');
  const [agree, setAgree] = useState(true);

  return (
    <Section
      title="Inputs & Forms"
      description="<TextField> es el caballo de batalla: une label, input, helperText y
        estados de error. `variant` cambia el look (outlined/filled/standard).
        Los controles (Checkbox, Switch, Radio) se envuelven en FormControlLabel
        para tener label clicable."
    >
      <Demo title="TextField: variants y estados" hint="error + helperText muestran validación. required pone el asterisco.">
        <TextField
          label="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
          helperText={name ? ' ' : 'Este campo es obligatorio'}
          error={!name}
          required
        />
        <TextField label="Filled" variant="filled" defaultValue="texto" />
        <TextField label="Standard" variant="standard" defaultValue="texto" />
        <TextField label="Deshabilitado" disabled defaultValue="no editable" />
      </Demo>

      <Demo title="Adornments, multiline y select" hint="select usa el mismo TextField con prop `select` + <MenuItem>.">
        <TextField
          label="Buscar"
          placeholder="Escribe..."
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            },
          }}
        />
        <TextField label="Comentario" multiline minRows={2} sx={{ minWidth: 240 }} />
        <TextField
          select
          label="Rol"
          value={role}
          onChange={(e) => setRole(e.target.value)}
          sx={{ minWidth: 160 }}
        >
          <MenuItem value="dev">Developer</MenuItem>
          <MenuItem value="design">Designer</MenuItem>
          <MenuItem value="pm">Product</MenuItem>
        </TextField>
      </Demo>

      <Demo title="Checkbox, Radio y Switch" hint="FormControlLabel = control + etiqueta clicable. FormLabel titula el grupo.">
        <FormGroup>
          <FormControlLabel
            control={<Checkbox checked={agree} onChange={(e) => setAgree(e.target.checked)} />}
            label="Acepto los términos"
          />
          <FormControlLabel control={<Switch defaultChecked />} label="Notificaciones" />
        </FormGroup>
        <FormControl>
          <FormLabel>Plan</FormLabel>
          <RadioGroup defaultValue="free" name="plan">
            <FormControlLabel value="free" control={<Radio />} label="Free" />
            <FormControlLabel value="pro" control={<Radio />} label="Pro" />
          </RadioGroup>
        </FormControl>
      </Demo>

      <Demo title="Slider" hint="marks, valueLabelDisplay y rango (array de 2 valores).">
        <Box sx={{ width: 260 }}>
          <Slider defaultValue={30} valueLabelDisplay="auto" />
          <Slider
            defaultValue={[20, 60]}
            valueLabelDisplay="auto"
            marks={[
              { value: 0, label: '0' },
              { value: 50, label: '50' },
              { value: 100, label: '100' },
            ]}
          />
        </Box>
      </Demo>

      <Demo title="Autocomplete" hint="Buscador con opciones; renderInput devuelve un TextField.">
        <Autocomplete
          options={COUNTRIES}
          sx={{ width: 280 }}
          renderInput={(params) => <TextField {...params} label="País" />}
        />
      </Demo>
    </Section>
  );
}
