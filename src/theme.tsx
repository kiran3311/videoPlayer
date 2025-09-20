import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    primary: {
      main: '#1976d2', // custom blue
    },
    secondary: {
      main: '#dc004e', // custom pink
    },
  },
  typography: {
    fontFamily: 'Roboto, sans-serif',
  },
});
