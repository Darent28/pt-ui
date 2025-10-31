import { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Typography,
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Paper,
  Grid,
  Alert,
  Snackbar
} from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import FlagIcon from '@mui/icons-material/Flag';

interface GoalsProps {
  currentStats: {
    weight: number;
    skeletalMuscleMass: number;
    bodyFatPercent: number;
    objective: string;
    mealsPerDay: number;
  };
  onUpdateStats: (stats: {
    weight: number;
    skeletalMuscleMass: number;
    bodyFatPercent: number;
    objective: string;
    mealsPerDay: number;
  }) => void;
}

export default function Goals({ currentStats, onUpdateStats }: GoalsProps) {
  const [showSuccess, setShowSuccess] = useState(false);
  const [formData, setFormData] = useState({
    weight: currentStats.weight || '',
    skeletalMuscleMass: currentStats.skeletalMuscleMass || '',
    bodyFatPercent: currentStats.bodyFatPercent || '',
    objective: currentStats.objective || '',
    mealsPerDay: currentStats.mealsPerDay || 3,
  });

  useEffect(() => {
    setFormData({
      weight: currentStats.weight || '',
      skeletalMuscleMass: currentStats.skeletalMuscleMass || '',
      bodyFatPercent: currentStats.bodyFatPercent || '',
      objective: currentStats.objective || '',
      mealsPerDay: currentStats.mealsPerDay || 3,
    });
  }, [currentStats]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | { name?: string; value: unknown }>) => {
    const name = e.target.name as string;
    const value = e.target.value;
    setFormData(prev => ({
      ...prev,
      [name]: ['weight', 'skeletalMuscleMass', 'bodyFatPercent', 'mealsPerDay'].includes(name)
        ? parseFloat(value as string) || value
        : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateStats({
      weight: Number(formData.weight),
      skeletalMuscleMass: Number(formData.skeletalMuscleMass),
      bodyFatPercent: Number(formData.bodyFatPercent),
      objective: formData.objective as string,
      mealsPerDay: Number(formData.mealsPerDay),
    });
    setShowSuccess(true);
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box display="flex" alignItems="center" gap={1} mb={3}>
        <FlagIcon sx={{ fontSize: 32, color: 'primary.main' }} />
        <Typography variant="h4" component="h2" fontWeight={600}>
          Current Stats & Preferences
        </Typography>
      </Box>

      <Box component="form" onSubmit={handleSubmit}>
        <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom color="primary" fontWeight={600}>
            Current Measurements
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                required
                type="number"
                name="weight"
                label="Current Weight (kg)"
                value={formData.weight}
                onChange={handleChange}
                inputProps={{ step: '0.1', min: 0 }}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                required
                type="number"
                name="skeletalMuscleMass"
                label="Skeletal Muscle Mass (kg)"
                value={formData.skeletalMuscleMass}
                onChange={handleChange}
                inputProps={{ step: '0.1', min: 0 }}
              />
            </Grid>

            <Grid item xs={12} sm={6} md={4}>
              <TextField
                fullWidth
                required
                type="number"
                name="bodyFatPercent"
                label="Body Fat (%)"
                value={formData.bodyFatPercent}
                onChange={handleChange}
                inputProps={{ step: '0.1', min: 0, max: 100 }}
              />
            </Grid>
          </Grid>
        </Paper>

        <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
          <Typography variant="h6" gutterBottom color="primary" fontWeight={600}>
            Training Preferences
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required>
                <InputLabel>Objective</InputLabel>
                <Select
                  name="objective"
                  value={formData.objective}
                  onChange={handleChange}
                  label="Objective"
                >
                  <MenuItem value="deficit">Caloric Deficit (Cut)</MenuItem>
                  <MenuItem value="bulk">Bulk</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                required
                type="number"
                name="mealsPerDay"
                label="Meals per Day"
                value={formData.mealsPerDay}
                onChange={handleChange}
                inputProps={{ min: 1, max: 10 }}
              />
            </Grid>
          </Grid>
        </Paper>

        <Button
          type="submit"
          variant="contained"
          size="large"
          startIcon={<SaveIcon />}
        >
          Save Stats
        </Button>
      </Box>

      <Snackbar
        open={showSuccess}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setShowSuccess(false)}>
          Stats saved successfully!
        </Alert>
      </Snackbar>
    </Container>
  );
}
