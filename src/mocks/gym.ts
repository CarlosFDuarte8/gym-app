const category = [
  {
    categoryId: 1,
    name: "Coxas e Gluteos",
    description:
      "Exercícios focados em fortalecer e tonificar as coxas e glúteos.",
  },
  {
    categoryId: 2,
    name: "Panturrilhas",
    description: "Exercícios para desenvolver a musculatura das panturrilhas.",
  },
  {
    categoryId: 3,
    name: "Bíceps",
    description: "Exercícios voltados para o fortalecimento dos bíceps.",
  },
  {
    categoryId: 4,
    name: "Tríceps",
    description: "Exercícios voltados para o fortalecimento dos tríceps.",
  },
  {
    categoryId: 5,
    name: "Ombros",
    description: "Exercícios voltados para o fortalecimento dos ombros.",
  },
  {
    categoryId: 6,
    name: "Abdômen",
    description:
      "Exercícios voltados para o fortalecimento dos músculos abdominais.",
  },
  {
    categoryId: 7,
    name: "Costas",
    description:
      "Exercícios voltados para o fortalecimento dos músculos das costas.",
  },
  {
    categoryId: 8,
    name: "Peito",
    description:
      "Exercícios voltados para o fortalecimento dos músculos do peito.",
  },
  {
    categoryId: 9,
    name: "Cardio",
    description: "Exercícios focados em melhorar a resistência cardiovascular.",
  },
  {
    categoryId: 10,
    name: "Ante-braços",
    description:
      "Exercícios voltados para o fortalecimento dos músculos dos ante-braços.",
  },
  {
    categoryId: 11,
    name: "Trapézios",
    description: "Exercícios voltados para o fortalecimento dos trapézios.",
  },
  {
    categoryId: 12,
    name: "Alongamentos",
    description: "Exercícios focados no alongamento e flexibilidade muscular.",
  },
];

const exercises = [
  {
    exerciseId: 1,
    categoryId: 1,
    name: "Aganchamento",
    description: "Exercício de agachamento com foco em coxas e glúteos.",
    image: "", // vai ser add ouma url ou subir um arquivo de imagem
  },
  {
    exerciseId: 2,
    categoryId: 1,
    name: "Avanço",
    description: "Exercício de avanço para coxas e glúteos.",
    image: "",
  },
  {
    exerciseId: 3,
    categoryId: 1,
    name: "A fundo",
    description: "Exercício de afundo para coxas e glúteos.",
    image: "",
  },
  {
    exerciseId: 4,
    categoryId: 1,
    name: "Banco Extensor",
    description: "Exercício de banco extensora para coxas e glúteos.",
    image: "",
  },
  {
    exerciseId: 5,
    categoryId: 1,
    name: "Leg Press",
    description: "Exercício de leg press para coxas e glúteos.",
    image: "",
  },
  {
    exerciseId: 6,
    categoryId: 2,
    name: "Elevação de Panturrilha",
    description: "Exercício de elevação de panturrilha.",
    image: "",
  },
  {
    exerciseId: 7,
    categoryId: 2,
    name: "Panturrilha Sentado",
    description: "Exercício de panturrilha sentado.",
    image: "",
  },
  {
    exerciseId: 8,
    categoryId: 2,
    name: "Panturrilha em Pé",
    description: "Exercício de panturrilha em pé.",
    image: "",
  },
  {
    exerciseId: 9,
    categoryId: 3,
    name: "Rosca Direta",
    description: "Exercício de rosca direta para bíceps.",
    image: "",
  },
  {
    exerciseId: 10,
    categoryId: 3,
    name: "Rosca Martelo",
    description: "Exercício de rosca martelo para bíceps.",
    image: "",
  },
  {
    exerciseId: 11,
    categoryId: 3,
    name: "Rosca Scott",
    description: "Exercício de rosca scott para bíceps.",
    image: "",
  },
  {
    exerciseId: 12,
    categoryId: 4,
    name: "Tríceps Testa",
    description: "Exercício de tríceps testa.",
    image: "",
  },
  {
    exerciseId: 13,
    categoryId: 4,
    name: "Mergulho",
    description: "Exercício de mergulho para tríceps.",
    image: "",
  },
  {
    exerciseId: 14,
    categoryId: 4,
    name: "Tríceps Pulley",
    description: "Exercício de tríceps pulley.",
    image: "",
  },
  {
    exerciseId: 15,
    categoryId: 5,
    name: "Elevação Lateral",
    description: "Exercício de elevação lateral para ombros.",
    image: "",
  },
  {
    exerciseId: 16,
    categoryId: 5,
    name: "Desenvolvimento",
    description: "Exercício de desenvolvimento para ombros.",
    image: "",
  },
  {
    exerciseId: 17,
    categoryId: 5,
    name: "Encolhimento",
    description: "Exercício de encolhimento para ombros.",
    image: "",
  },
  {
    exerciseId: 18,
    categoryId: 6,
    name: "Abdominal Tradicional",
    description: "Exercício de abdominal tradicional.",
    image: "",
  },
  {
    exerciseId: 19,
    categoryId: 6,
    name: "Abdominal Flexionado",
    description: "Exercício de abdominal flexionado.",
    image: "",
  },
  {
    exerciseId: 20,
    categoryId: 6,
    name: "Abdominal Oblíquo",
    description: "Exercício de abdominal oblíquo.",
    image: "",
  },
  {
    exerciseId: 21,
    categoryId: 7,
    name: "Puxada Frontal",
    description: "Exercício de puxada frontal para costas.",
    image: "",
  },
  {
    exerciseId: 22,
    categoryId: 7,
    name: "Remada Curvada",
    description: "Exercício de remada curvada para costas.",
    image: "",
  },
  {
    exerciseId: 23,
    categoryId: 7,
    name: "Puxada Costas",
    description: "Exercício de puxada para costas.",
    image: "",
  },
  {
    exerciseId: 24,
    categoryId: 8,
    name: "Puxada Alta",
    description: "Exercício de puxada alta para costas.",
    image: "",
  },
  {
    exerciseId: 25,
    categoryId: 8,
    name: "Puxada Baixa",
    description: "Exercício de puxada baixa para costas.",
    image: "",
  },
  {
    exerciseId: 26,
    categoryId: 8,
    name: "Supino Reto",
    description: "Exercício de supino reto para peito.",
    image: "",
  },
  {
    exerciseId: 27,
    categoryId: 9,
    name: "Corrida",
    description: "Exercício de corrida para cardio.",
    image: "",
  },
  {
    exerciseId: 28,
    categoryId: 9,
    name: "Bicicleta",
    description: "Exercício de bicicleta para cardio.",
    image: "",
  },
  {
    exerciseId: 29,
    categoryId: 9,
    name: "Pular Corda",
    description: "Exercício de pular corda para cardio.",
    image: "",
  },
  {
    exerciseId: 30,
    categoryId: 10,
    name: "Rosca Inversa",
    description: "Exercício de rosca inversa para ante-braços.",
    image: "",
  },
  {
    exerciseId: 31,
    categoryId: 10,
    name: "Pronação de Punho",
    description: "Exercício de pronação de punho para ante-braços.",
    image: "",
  },
  {
    exerciseId: 32,
    categoryId: 10,
    name: "Supinação de Punho",
    description: "Exercício de supinação de punho para ante-braços.",
    image: "",
  },
  {
    exerciseId: 33,
    categoryId: 11,
    name: "Encolhimento de Ombros",
    description: "Exercício de encolhimento de ombros para trapézios.",
    image: "",
  },
  {
    exerciseId: 34,
    categoryId: 11,
    name: "Remada Alta",
    description: "Exercício de remada alta para trapézios.",
    image: "",
  },
  {
    exerciseId: 35,
    categoryId: 11,
    name: "Remada Curvada",
    description: "Exercício de remada curvada para trapézios.",
    image: "",
  },
  {
    exerciseId: 36,
    categoryId: 11,
    name: "Remada Unilateral",
    description: "Exercício de remada unilateral para trapézios.",
    image: "",
  },
  {
    exerciseId: 37,
    categoryId: 12,
    name: "Alongamento de Pernas",
    description: "Exercício de alongamento de pernas.",
    image: "",
  },
  {
    exerciseId: 38,
    categoryId: 12,
    name: "Alongamento de Braços",
    description: "Exercício de alongamento de braços.",
    image: "",
  },
  {
    exerciseId: 39,
    categoryId: 12,
    name: "Alongamento de Costas",
    description: "Exercício de alongamento de costas.",
    image: "",
  },
];

const treinningPlans = [
  {
    treinningPlanId: 1,
    name: "Plano de Treino A",
    description: "Plano de treino focado em força e hipertrofia.",
    exercises: [
      { exerciseId: 1, sets: 4, reps: 10 },
      { exerciseId: 2, sets: 3, reps: 12 },
      { exerciseId: 3, sets: 4, reps: 8 },
      { exerciseId: 4, sets: 3, reps: 10 },
      { exerciseId: 5, sets: 4, reps: 6 },
    ],
    restTime: 60, // tempo de descanso em segundos
    type: "força",
    intensity: "alto",
    duration: 240, // duração do treino em minutos
    // uma variável para pode recomendar os dias da semana que o treino será feito
    recommendedDays: ["Segunda", "Quarta", "Sexta"],
    
  },
  {
    treinningPlanId: 2,
    name: "Plano de Treino B",
    description: "Plano de treino focado em resistência e definição.",
    exercises: [
      { exerciseId: 6, sets: 4, reps: 12 },
      { exerciseId: 7, sets: 3, reps: 15 },
      { exerciseId: 8, sets: 4, reps: 10 },
    ],
    restTime: 45, // tempo de descanso em segundos
    type: "resistência",
    intensity: "médio",
    duration: 180, // duração do treino em minutos
    recommendedDays: ["Terça", "Quinta", "Sábado"],
    
  },
  {
    treinningPlanId: 3,
    name: "Plano de Treino C",
    description: "Plano de treino focado em mobilidade e flexibilidade.",
    exercises: [
      { exerciseId: 9, sets: 4, reps: 12 },
      { exerciseId: 10, sets: 3, reps: 15 },
      { exerciseId: 11, sets: 4, reps: 10 },
    ],
    restTime: 30, // tempo de descanso em segundos
    type: "mobilidade",
    intensity: "baixo",
    duration: 120, // duração do treino em minutos
    recommendedDays: ["Quarta", "Sábado"],
    
  },
  {
    treinningPlanId: 4,
    name: "Plano de Treino D",
    description: "Plano de treino focado em cardio e resistência.",
    exercises: [
      { exerciseId: 12, sets: 4, reps: 15 },
      { exerciseId: 13, sets: 3, reps: 20 },
      { exerciseId: 14, sets: 4, reps: 12 },
    ],
    restTime: 30, // tempo de descanso em segundos
    type: "cardio",
    intensity: "alto",
    duration: 150, // duração do treino em minutos
    recommendedDays: ["Segunda", "Quarta", "Sexta"],
    
  },
];

//  variavel para mostrar os treinos que o usuário já fez
const userWorkouts = [
  {
    workoutId: 1,
    date: "2023-10-01",
    duration: 60, // duração do treino em minutos
    exercises: [
      { exerciseId: 1, sets: 4, reps: 10 },
      { exerciseId: 2, sets: 3, reps: 12 },
      { exerciseId: 3, sets: 4, reps: 8 },
    ],
    notes: "Treino focado em força e hipertrofia.",
    rating: 4, // avaliação do treino de 1 a 5
  },
];

// variavel para mostrar o nome do usuario, os treinos, as ultimas medias(peso kg, altura cm, idade anos), o plano de treino e vercimento do treino
const users = [
  {
    userId: 1,
    name: "Carlos Duarte",
    workouts: userWorkouts,
    latestMetrics: {
      weight: 75, // em kg
      height: 175, // em cm
      age: 30, // em anos
    },
    trainingPlan: {
        treinningPlanIds: [1, 2, 3, 4], // ids dos planos de treino
        observations: "Treino focado em força e resistência.",
    }, // plano de treino atual
    history: {
      //    historico dos treinos feitos pelo usuario e os dias e horarios que ele fez
      workouts: [
        {
          date: "2023-10-01",
          workoutId: 1,
          time: "09:00",
        },
      ],
    },
  },
];

export { category, exercises, treinningPlans, userWorkouts, users };
