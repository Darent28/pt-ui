import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Chip,
  List,
  ListItem,
  ListItemText,
  Divider
} from '@mui/material';
import RestaurantIcon from '@mui/icons-material/Restaurant';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';

interface MonthDietProps {
  currentStats: {
    weight: number;
    bodyFatPercent: number;
    objective: string;
    mealsPerDay: number;
  };
}

export default function MonthDiet({ currentStats }: MonthDietProps) {

  // Calculate macros based on user data
  const calculateMacros = () => {
    if (!currentStats.weight || !currentStats.objective) {
      return null;
    }

    let calories = 0;
    const leanBodyMass = currentStats.weight - (currentStats.weight * currentStats.bodyFatPercent / 100);

    // Basic calorie calculation (simplified)
    if (currentStats.objective === 'deficit') {
      calories = leanBodyMass * 26; // ~26 cal per kg of LBM for cutting
    } else if (currentStats.objective === 'bulk') {
      calories = leanBodyMass * 33; // ~33 cal per kg of LBM for bulking
    }

    // Macro split
    const proteinGrams = currentStats.weight * 2.2; // 2.2g per kg bodyweight
    const proteinCals = proteinGrams * 4;

    const fatGrams = currentStats.weight * 0.8; // 0.8g per kg bodyweight
    const fatCals = fatGrams * 9;

    const carbCals = calories - proteinCals - fatCals;
    const carbGrams = carbCals / 4;

    return {
      totalCalories: Math.round(calories),
      protein: Math.round(proteinGrams),
      carbs: Math.round(carbGrams),
      fats: Math.round(fatGrams),
    };
  };

  const macros = calculateMacros();

  const generateMealPlan = () => {
    if (!macros) return [];

    const meals = [];
    const caloriesPerMeal = macros.totalCalories / currentStats.mealsPerDay;
    const proteinPerMeal = macros.protein / currentStats.mealsPerDay;
    const carbsPerMeal = macros.carbs / currentStats.mealsPerDay;
    const fatsPerMeal = macros.fats / currentStats.mealsPerDay;

    for (let i = 0; i < currentStats.mealsPerDay; i++) {
      meals.push({
        name: `Meal ${i + 1}`,
        calories: Math.round(caloriesPerMeal),
        protein: Math.round(proteinPerMeal),
        carbs: Math.round(carbsPerMeal),
        fats: Math.round(fatsPerMeal),
      });
    }

    return meals;
  };

  const meals = generateMealPlan();

  if (!currentStats.weight || !currentStats.objective) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Typography variant="h4" component="h2" gutterBottom fontWeight={600}>
          Month Diet Plan
        </Typography>
        <Paper elevation={2} sx={{ p: 4, textAlign: 'center' }}>
          <Typography variant="body1" color="text.secondary">
            Please complete your goals in the Goals tab first to generate your diet plan.
          </Typography>
        </Paper>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" component="h2" gutterBottom fontWeight={600}>
        Month Diet Plan
      </Typography>

      <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
        <Typography variant="h6" gutterBottom color="primary" fontWeight={600}>
          Daily Macros
        </Typography>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={3} sx={{ bgcolor: 'primary.main', color: 'white', borderTop: 4, borderColor: 'primary.dark' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <LocalFireDepartmentIcon sx={{ fontSize: 40, mb: 1 }} />
                <Typography variant="body2" gutterBottom>
                  Total Calories
                </Typography>
                <Typography variant="h3" fontWeight={700}>
                  {macros?.totalCalories}
                </Typography>
                <Typography variant="caption">kcal</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={3} sx={{ bgcolor: 'success.main', color: 'white', borderTop: 4, borderColor: 'success.dark' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="body2" gutterBottom>
                  Protein
                </Typography>
                <Typography variant="h3" fontWeight={700}>
                  {macros?.protein}
                </Typography>
                <Typography variant="caption">grams</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={3} sx={{ bgcolor: 'warning.main', color: 'white', borderTop: 4, borderColor: 'warning.dark' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="body2" gutterBottom>
                  Carbohydrates
                </Typography>
                <Typography variant="h3" fontWeight={700}>
                  {macros?.carbs}
                </Typography>
                <Typography variant="caption">grams</Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={3} sx={{ bgcolor: 'error.main', color: 'white', borderTop: 4, borderColor: 'error.dark' }}>
              <CardContent sx={{ textAlign: 'center' }}>
                <Typography variant="body2" gutterBottom>
                  Fats
                </Typography>
                <Typography variant="h3" fontWeight={700}>
                  {macros?.fats}
                </Typography>
                <Typography variant="caption">grams</Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </Paper>

      <Box sx={{ mb: 3 }}>
        <Box display="flex" alignItems="center" gap={1} mb={2}>
          <RestaurantIcon color="primary" />
          <Typography variant="h6" color="primary" fontWeight={600}>
            Daily Meal Breakdown ({currentStats.mealsPerDay} meals)
          </Typography>
        </Box>
        <Grid container spacing={2}>
          {meals.map((meal, index) => (
            <Grid item xs={12} sm={6} md={4} key={index}>
              <Card elevation={2} sx={{ height: '100%', borderLeft: 4, borderColor: 'primary.main' }}>
                <CardContent>
                  <Box display="flex" alignItems="center" justifyContent="space-between" mb={2}>
                    <Typography variant="h6" fontWeight={600}>
                      {meal.name}
                    </Typography>
                    <Chip
                      label={`${meal.calories} kcal`}
                      color="primary"
                      size="small"
                    />
                  </Box>
                  <Divider sx={{ mb: 2 }} />
                  <Box display="flex" flexDirection="column" gap={1}>
                    <Box display="flex" justifyContent="space-between" sx={{ p: 1, bgcolor: 'grey.50', borderRadius: 1 }}>
                      <Typography variant="body2" fontWeight={500}>Protein:</Typography>
                      <Typography variant="body2" fontWeight={600}>{meal.protein}g</Typography>
                    </Box>
                    <Box display="flex" justifyContent="space-between" sx={{ p: 1, bgcolor: 'grey.50', borderRadius: 1 }}>
                      <Typography variant="body2" fontWeight={500}>Carbs:</Typography>
                      <Typography variant="body2" fontWeight={600}>{meal.carbs}g</Typography>
                    </Box>
                    <Box display="flex" justifyContent="space-between" sx={{ p: 1, bgcolor: 'grey.50', borderRadius: 1 }}>
                      <Typography variant="body2" fontWeight={500}>Fats:</Typography>
                      <Typography variant="body2" fontWeight={600}>{meal.fats}g</Typography>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Box>

      <Paper elevation={2} sx={{ p: 3 }}>
        <Typography variant="h6" gutterBottom color="primary" fontWeight={600}>
          Guidelines
        </Typography>
        <List>
          <ListItem>
            <ListItemText
              primary={`These macros are calculated based on your current stats and ${currentStats.objective === 'deficit' ? 'cutting' : 'bulking'} goal`}
            />
          </ListItem>
          <ListItem>
            <ListItemText primary="Distribute your meals throughout the day according to your schedule" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Stay hydrated - aim for at least 3-4 liters of water per day" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Track your progress weekly in the Metrics tab" />
          </ListItem>
          <ListItem>
            <ListItemText primary="Adjust macros based on your progress after 2-3 weeks" />
          </ListItem>
        </List>
      </Paper>
    </Container>
  );
}
