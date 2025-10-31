import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Button,
  Paper,
  Grid,
  Card,
  CardContent,
  Snackbar,
  Alert
} from '@mui/material';
import AddCircleIcon from '@mui/icons-material/AddCircle';
import FitnessCenterIcon from '@mui/icons-material/FitnessCenter';
import MonitorWeightIcon from '@mui/icons-material/MonitorWeight';
import PercentIcon from '@mui/icons-material/Percent';

interface MetricsProps {
  currentStats: {
    weight: number;
    skeletalMuscleMass: number;
    bodyFatPercent: number;
  };
  metricsHistory: Array<{
    date: string;
    weight: number;
    skeletalMuscleMass: number;
    bodyFatPercent: number;
  }>;
  onAddMetric: (metric: {
    date: string;
    weight: number;
    skeletalMuscleMass: number;
    bodyFatPercent: number;
  }) => void;
}

export default function Metrics({ currentStats, metricsHistory, onAddMetric }: MetricsProps) {
  const [showSuccess, setShowSuccess] = useState(false);

  const handleAddMetric = () => {
    const today = new Date().toISOString().split('T')[0];
    onAddMetric({
      date: today,
      weight: currentStats.weight,
      skeletalMuscleMass: currentStats.skeletalMuscleMass,
      bodyFatPercent: currentStats.bodyFatPercent,
    });
    setShowSuccess(true);
  };

  const getBarHeight = (value: number, max: number) => {
    return `${(value / max) * 100}%`;
  };

  const maxWeight = Math.max(...metricsHistory.map(m => m.weight), currentStats.weight, 100);
  const maxMuscle = Math.max(...metricsHistory.map(m => m.skeletalMuscleMass), currentStats.skeletalMuscleMass, 50);
  const maxBodyFat = 50;

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h2" gutterBottom fontWeight={600}>
        Your Metrics
      </Typography>

      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom color="primary" fontWeight={600}>
          Current Stats
        </Typography>
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} sm={4}>
            <Card elevation={1} sx={{ bgcolor: 'primary.light', color: 'white' }}>
              <CardContent>
                <Box display="flex" alignItems="center" gap={1} mb={1}>
                  <MonitorWeightIcon />
                  <Typography variant="body2">Weight</Typography>
                </Box>
                <Typography variant="h4" fontWeight={700}>
                  {currentStats.weight || 0} kg
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Card elevation={1} sx={{ bgcolor: 'success.light', color: 'white' }}>
              <CardContent>
                <Box display="flex" alignItems="center" gap={1} mb={1}>
                  <FitnessCenterIcon />
                  <Typography variant="body2">Skeletal Muscle Mass</Typography>
                </Box>
                <Typography variant="h4" fontWeight={700}>
                  {currentStats.skeletalMuscleMass || 0} kg
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Card elevation={1} sx={{ bgcolor: 'error.light', color: 'white' }}>
              <CardContent>
                <Box display="flex" alignItems="center" gap={1} mb={1}>
                  <PercentIcon />
                  <Typography variant="body2">Body Fat</Typography>
                </Box>
                <Typography variant="h4" fontWeight={700}>
                  {currentStats.bodyFatPercent || 0}%
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
        <Button
          variant="contained"
          startIcon={<AddCircleIcon />}
          onClick={handleAddMetric}
          size="large"
        >
          Record Today's Metrics
        </Button>
      </Paper>

      {metricsHistory.length > 0 && (
        <Box>
          <Typography variant="h6" gutterBottom color="primary" fontWeight={600} sx={{ mb: 2 }}>
            Progress Over Time
          </Typography>

          <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
            <Typography variant="subtitle1" gutterBottom fontWeight={600}>
              Weight (kg)
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'flex-end', height: 200, gap: 1, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
              {metricsHistory.map((metric, index) => (
                <Box key={index} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, height: '100%', justifyContent: 'flex-end' }}>
                  <Box
                    sx={{
                      width: '100%',
                      maxWidth: 60,
                      bgcolor: 'primary.main',
                      borderRadius: '4px 4px 0 0',
                      minHeight: 20,
                      height: getBarHeight(metric.weight, maxWeight),
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'center',
                      transition: 'all 0.3s',
                      '&:hover': { opacity: 0.8 }
                    }}
                  >
                    <Typography variant="caption" sx={{ color: 'white', fontWeight: 600, p: 0.5 }}>
                      {metric.weight}
                    </Typography>
                  </Box>
                  <Typography variant="caption" sx={{ mt: 0.5, color: 'text.secondary' }}>
                    {metric.date.slice(5)}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>

          <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
            <Typography variant="subtitle1" gutterBottom fontWeight={600}>
              Skeletal Muscle Mass (kg)
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'flex-end', height: 200, gap: 1, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
              {metricsHistory.map((metric, index) => (
                <Box key={index} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, height: '100%', justifyContent: 'flex-end' }}>
                  <Box
                    sx={{
                      width: '100%',
                      maxWidth: 60,
                      bgcolor: 'success.main',
                      borderRadius: '4px 4px 0 0',
                      minHeight: 20,
                      height: getBarHeight(metric.skeletalMuscleMass, maxMuscle),
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'center',
                      transition: 'all 0.3s',
                      '&:hover': { opacity: 0.8 }
                    }}
                  >
                    <Typography variant="caption" sx={{ color: 'white', fontWeight: 600, p: 0.5 }}>
                      {metric.skeletalMuscleMass}
                    </Typography>
                  </Box>
                  <Typography variant="caption" sx={{ mt: 0.5, color: 'text.secondary' }}>
                    {metric.date.slice(5)}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>

          <Paper elevation={2} sx={{ p: 3 }}>
            <Typography variant="subtitle1" gutterBottom fontWeight={600}>
              Body Fat (%)
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'flex-end', height: 200, gap: 1, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
              {metricsHistory.map((metric, index) => (
                <Box key={index} sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flex: 1, height: '100%', justifyContent: 'flex-end' }}>
                  <Box
                    sx={{
                      width: '100%',
                      maxWidth: 60,
                      bgcolor: 'error.main',
                      borderRadius: '4px 4px 0 0',
                      minHeight: 20,
                      height: getBarHeight(metric.bodyFatPercent, maxBodyFat),
                      display: 'flex',
                      alignItems: 'flex-start',
                      justifyContent: 'center',
                      transition: 'all 0.3s',
                      '&:hover': { opacity: 0.8 }
                    }}
                  >
                    <Typography variant="caption" sx={{ color: 'white', fontWeight: 600, p: 0.5 }}>
                      {metric.bodyFatPercent}%
                    </Typography>
                  </Box>
                  <Typography variant="caption" sx={{ mt: 0.5, color: 'text.secondary' }}>
                    {metric.date.slice(5)}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Box>
      )}

      {metricsHistory.length === 0 && (
        <Paper elevation={2} sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="body1" color="text.secondary">
            No metrics recorded yet. Click "Record Today's Metrics" to start tracking your progress!
          </Typography>
        </Paper>
      )}

      <Snackbar
        open={showSuccess}
        autoHideDuration={3000}
        onClose={() => setShowSuccess(false)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert severity="success" onClose={() => setShowSuccess(false)}>
          Metric added successfully!
        </Alert>
      </Snackbar>
    </Container>
  );
}
