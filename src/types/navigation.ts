import { NavigationProp } from "@react-navigation/native";
import { TrainingPlan } from "./workout";

export type RootStackParamList = {
  Home: undefined;
  Workout: undefined;
  WorkoutDetail: { plan: TrainingPlan };
  ExerciseManagement: { categoryId?: number };
  CategoryManagement: undefined;
  TrainingPlanManagement: undefined;
  TrainingPlanDetail: { planId: number };
  Reports: undefined;
  PhysicalAssessment: undefined;
  Menu: undefined;
  Login: undefined;
  Register: undefined;
  Settings: undefined;
  NotificationSettings: undefined;
  Profile: undefined;
};

export type NavigationProps = NavigationProp<RootStackParamList>;
