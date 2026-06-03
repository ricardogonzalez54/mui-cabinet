import type { ComponentType } from 'react';

// Iconos: cada uno es un componente React. Se importan individualmente
// (tree-shaking) desde @mui/icons-material.
import TextFieldsIcon from '@mui/icons-material/TextFields';
import SmartButtonIcon from '@mui/icons-material/SmartButton';
import InputIcon from '@mui/icons-material/Input';
import LayersIcon from '@mui/icons-material/Layers';
import NotificationsIcon from '@mui/icons-material/Notifications';
import ViewQuiltIcon from '@mui/icons-material/ViewQuilt';
import ViewListIcon from '@mui/icons-material/ViewList';
import TableChartIcon from '@mui/icons-material/TableChart';
import EventIcon from '@mui/icons-material/Event';

import { TypographySection } from './TypographySection';
import { ButtonsSection } from './ButtonsSection';
import { InputsSection } from './InputsSection';
import { SurfacesSection } from './SurfacesSection';
import { FeedbackSection } from './FeedbackSection';
import { LayoutSection } from './LayoutSection';
import { DataDisplaySection } from './DataDisplaySection';
import { DataGridSection } from './DataGridSection';
import { PickersSection } from './PickersSection';

export type SectionEntry = {
  id: string;
  label: string;
  group: 'Core' | 'MUI X';
  icon: ComponentType;
  Component: ComponentType;
};

export const SECTIONS: SectionEntry[] = [
  { id: 'typography', label: 'Typography', group: 'Core', icon: TextFieldsIcon, Component: TypographySection },
  { id: 'buttons', label: 'Buttons', group: 'Core', icon: SmartButtonIcon, Component: ButtonsSection },
  { id: 'inputs', label: 'Inputs & Forms', group: 'Core', icon: InputIcon, Component: InputsSection },
  { id: 'surfaces', label: 'Surfaces', group: 'Core', icon: LayersIcon, Component: SurfacesSection },
  { id: 'feedback', label: 'Feedback', group: 'Core', icon: NotificationsIcon, Component: FeedbackSection },
  { id: 'layout', label: 'Layout (Box/Stack/Grid)', group: 'Core', icon: ViewQuiltIcon, Component: LayoutSection },
  { id: 'data-display', label: 'Data Display', group: 'Core', icon: ViewListIcon, Component: DataDisplaySection },
  { id: 'data-grid', label: 'Data Grid', group: 'MUI X', icon: TableChartIcon, Component: DataGridSection },
  { id: 'pickers', label: 'Date & Time Pickers', group: 'MUI X', icon: EventIcon, Component: PickersSection },
];
