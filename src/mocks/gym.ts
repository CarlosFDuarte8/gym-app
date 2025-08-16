const category = [
  {
    categoryId: 1,
    name: "Coxas e Glúteos",
    description: "Exercícios focados em fortalecer e tonificar as coxas e glúteos.",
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
    description: "Exercícios voltados para o fortalecimento dos músculos abdominais.",
  },
  {
    categoryId: 7,
    name: "Costas",
    description: "Exercícios voltados para o fortalecimento dos músculos das costas.",
  },
  {
    categoryId: 8,
    name: "Peito",
    description: "Exercícios voltados para o fortalecimento dos músculos do peito.",
  },
  {
    categoryId: 9,
    name: "Cardio",
    description: "Exercícios focados em melhorar a resistência cardiovascular.",
  },
  {
    categoryId: 10,
    name: "Ante-braços",
    description: "Exercícios voltados para o fortalecimento dos músculos dos ante-braços.",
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
    name: "Agachamento",
    description: "Exercício de agachamento com foco em coxas e glúteos.",
    image: "",
    instructions: "1. Fique em pé com os pés na largura dos ombros\n2. Desça como se fosse sentar em uma cadeira\n3. Mantenha o peito ereto e os joelhos alinhados\n4. Retorne à posição inicial",
    muscleGroups: ["Quadríceps", "Glúteos", "Isquiotibiais"],
    equipment: "Peso corporal",
    difficulty: "Iniciante",
  },
  {
    exerciseId: 2,
    categoryId: 1,
    name: "Avanço",
    description: "Exercício de avanço para coxas e glúteos.",
    image: "",
    instructions: "1. Dê um passo à frente com uma perna\n2. Desça até formar um ângulo de 90° nos joelhos\n3. Empurre com a perna da frente para voltar\n4. Alterne as pernas",
    muscleGroups: ["Quadríceps", "Glúteos"],
    equipment: "Peso corporal",
    difficulty: "Intermediário",
  },
  {
    exerciseId: 3,
    categoryId: 1,
    name: "Afundo",
    description: "Exercício de afundo para coxas e glúteos.",
    image: "",
    instructions: "1. Posicione-se em pé com os pés na largura dos quadris\n2. Dê um passo largo para trás\n3. Desça flexionando ambos os joelhos\n4. Retorne à posição inicial",
    muscleGroups: ["Quadríceps", "Glúteos", "Isquiotibiais"],
    equipment: "Peso corporal",
    difficulty: "Intermediário",
  },
  {
    exerciseId: 4,
    categoryId: 1,
    name: "Leg Press",
    description: "Exercício de leg press para coxas e glúteos.",
    image: "",
    instructions: "1. Sente-se no aparelho com as costas apoiadas\n2. Posicione os pés na plataforma\n3. Empurre a plataforma com força\n4. Retorne controladamente",
    muscleGroups: ["Quadríceps", "Glúteos", "Isquiotibiais"],
    equipment: "Máquina de Leg Press",
    difficulty: "Intermediário",
  },
  {
    exerciseId: 5,
    categoryId: 1,
    name: "Stiff",
    description: "Exercício de levantamento terra stiff para posteriores.",
    image: "",
    instructions: "1. Segure a barra com pegada pronada\n2. Mantenha as pernas levemente flexionadas\n3. Desça a barra mantendo as costas retas\n4. Suba contraindo os glúteos",
    muscleGroups: ["Isquiotibiais", "Glúteos", "Eretores da Espinha"],
    equipment: "Barra",
    difficulty: "Avançado",
  },
  {
    exerciseId: 6,
    categoryId: 2,
    name: "Elevação de Panturrilha",
    description: "Exercício de elevação de panturrilha em pé.",
    image: "",
    instructions: "1. Fique em pé com os pés na largura dos ombros\n2. Eleve-se na ponta dos pés\n3. Mantenha a contração por 2 segundos\n4. Desça controladamente",
    muscleGroups: ["Gastrocnêmio", "Sóleo"],
    equipment: "Peso corporal",
    difficulty: "Iniciante",
  },
  {
    exerciseId: 7,
    categoryId: 2,
    name: "Panturrilha Sentado",
    description: "Exercício de panturrilha sentado.",
    image: "",
    instructions: "1. Sente-se com os pés apoiados no chão\n2. Coloque peso sobre as coxas\n3. Eleve os calcanhares\n4. Desça controladamente",
    muscleGroups: ["Sóleo"],
    equipment: "Halteres",
    difficulty: "Iniciante",
  },
  {
    exerciseId: 8,
    categoryId: 2,
    name: "Panturrilha no Smith",
    description: "Exercício de panturrilha no aparelho Smith.",
    image: "",
    instructions: "1. Posicione-se debaixo da barra do Smith\n2. Coloque um step sob os pés\n3. Eleve-se na ponta dos pés\n4. Desça alongando bem a panturrilha",
    muscleGroups: ["Gastrocnêmio", "Sóleo"],
    equipment: "Smith Machine",
    difficulty: "Intermediário",
  },
  {
    exerciseId: 9,
    categoryId: 3,
    name: "Rosca Direta",
    description: "Exercício de rosca direta para bíceps.",
    image: "",
    instructions: "1. Segure o peso com as palmas voltadas para cima\n2. Mantenha os cotovelos junto ao corpo\n3. Flexione os braços levantando o peso\n4. Desça controladamente",
    muscleGroups: ["Bíceps"],
    equipment: "Halteres",
    difficulty: "Iniciante",
  },
  {
    exerciseId: 10,
    categoryId: 3,
    name: "Rosca Martelo",
    description: "Exercício de rosca martelo para bíceps.",
    image: "",
    instructions: "1. Segure os halteres com pegada neutra\n2. Mantenha os cotovelos fixos\n3. Flexione alternadamente os braços\n4. Controle a descida",
    muscleGroups: ["Bíceps", "Braquiorradial"],
    equipment: "Halteres",
    difficulty: "Iniciante",
  },
  {
    exerciseId: 11,
    categoryId: 3,
    name: "Rosca Scott",
    description: "Exercício de rosca scott para bíceps.",
    image: "",
    instructions: "1. Sente-se no banco Scott\n2. Apoie os braços no suporte\n3. Flexione os braços com movimento controlado\n4. Evite estender completamente",
    muscleGroups: ["Bíceps"],
    equipment: "Banco Scott",
    difficulty: "Intermediário",
  },
  {
    exerciseId: 12,
    categoryId: 4,
    name: "Tríceps Testa",
    description: "Exercício de tríceps testa deitado.",
    image: "",
    instructions: "1. Deite-se no banco com a barra\n2. Mantenha os cotovelos fixos\n3. Flexione apenas os antebraços\n4. Estenda controladamente",
    muscleGroups: ["Tríceps"],
    equipment: "Barra",
    difficulty: "Intermediário",
  },
  {
    exerciseId: 13,
    categoryId: 4,
    name: "Mergulho",
    description: "Exercício de mergulho para tríceps.",
    image: "",
    instructions: "1. Apoie-se nas barras paralelas\n2. Desça flexionando os cotovelos\n3. Mantenha o corpo inclinado para frente\n4. Suba empurrando com força",
    muscleGroups: ["Tríceps", "Peitorais"],
    equipment: "Barras Paralelas",
    difficulty: "Avançado",
  },
  {
    exerciseId: 14,
    categoryId: 4,
    name: "Tríceps Pulley",
    description: "Exercício de tríceps no pulley.",
    image: "",
    instructions: "1. Fique de frente para o aparelho\n2. Segure a corda ou barra\n3. Mantenha os cotovelos fixos\n4. Estenda os braços para baixo",
    muscleGroups: ["Tríceps"],
    equipment: "Pulley",
    difficulty: "Iniciante",
  },
  {
    exerciseId: 15,
    categoryId: 5,
    name: "Elevação Lateral",
    description: "Exercício de elevação lateral para ombros.",
    image: "",
    instructions: "1. Segure os halteres ao lado do corpo\n2. Eleve os braços lateralmente\n3. Pare na altura dos ombros\n4. Desça controladamente",
    muscleGroups: ["Deltóide Médio"],
    equipment: "Halteres",
    difficulty: "Iniciante",
  },
  {
    exerciseId: 16,
    categoryId: 5,
    name: "Desenvolvimento",
    description: "Exercício de desenvolvimento para ombros.",
    image: "",
    instructions: "1. Sente-se com as costas apoiadas\n2. Segure os halteres na altura dos ombros\n3. Empurre para cima até estender os braços\n4. Desça controladamente",
    muscleGroups: ["Deltóide Anterior", "Deltóide Médio"],
    equipment: "Halteres",
    difficulty: "Intermediário",
  },
  {
    exerciseId: 17,
    categoryId: 5,
    name: "Elevação Frontal",
    description: "Exercício de elevação frontal para ombros.",
    image: "",
    instructions: "1. Segure os halteres à frente do corpo\n2. Eleve alternadamente à frente\n3. Pare na altura dos ombros\n4. Desça controladamente",
    muscleGroups: ["Deltóide Anterior"],
    equipment: "Halteres",
    difficulty: "Iniciante",
  },
  {
    exerciseId: 18,
    categoryId: 6,
    name: "Abdominal Tradicional",
    description: "Exercício de abdominal tradicional.",
    image: "",
    instructions: "1. Deite-se com os joelhos flexionados\n2. Coloque as mãos atrás da cabeça\n3. Flexione o tronco sem forçar o pescoço\n4. Desça controladamente",
    muscleGroups: ["Reto Abdominal"],
    equipment: "Peso corporal",
    difficulty: "Iniciante",
  },
  {
    exerciseId: 19,
    categoryId: 6,
    name: "Prancha",
    description: "Exercício de prancha isométrica.",
    image: "",
    instructions: "1. Apoie-se nos antebraços e pontas dos pés\n2. Mantenha o corpo alinhado\n3. Contraia o abdômen\n4. Mantenha a posição pelo tempo determinado",
    muscleGroups: ["Core", "Reto Abdominal"],
    equipment: "Peso corporal",
    difficulty: "Intermediário",
  },
  {
    exerciseId: 20,
    categoryId: 6,
    name: "Abdominal Oblíquo",
    description: "Exercício de abdominal oblíquo.",
    image: "",
    instructions: "1. Deite-se de lado\n2. Flexione o tronco lateralmente\n3. Contraia o oblíquo\n4. Alterne os lados",
    muscleGroups: ["Oblíquos"],
    equipment: "Peso corporal",
    difficulty: "Intermediário",
  },
  {
    exerciseId: 21,
    categoryId: 7,
    name: "Puxada Frontal",
    description: "Exercício de puxada frontal para costas.",
    image: "",
    instructions: "1. Sente-se no aparelho de puxada\n2. Segure a barra com pegada pronada\n3. Puxe a barra até o peito\n4. Retorne controladamente",
    muscleGroups: ["Latíssimo", "Rombóides", "Bíceps"],
    equipment: "Puxador",
    difficulty: "Intermediário",
  },
  {
    exerciseId: 22,
    categoryId: 7,
    name: "Remada Curvada",
    description: "Exercício de remada curvada para costas.",
    image: "",
    instructions: "1. Incline o tronco para frente\n2. Segure a barra com pegada pronada\n3. Puxe a barra até o abdômen\n4. Mantenha as costas retas",
    muscleGroups: ["Latíssimo", "Rombóides", "Trapézio"],
    equipment: "Barra",
    difficulty: "Avançado",
  },
  {
    exerciseId: 23,
    categoryId: 7,
    name: "Remada Unilateral",
    description: "Exercício de remada unilateral com halter.",
    image: "",
    instructions: "1. Apoie um joelho no banco\n2. Segure o halter com o braço oposto\n3. Puxe o peso até o quadril\n4. Mantenha as costas retas",
    muscleGroups: ["Latíssimo", "Rombóides"],
    equipment: "Halteres",
    difficulty: "Intermediário",
  },
  {
    exerciseId: 24,
    categoryId: 8,
    name: "Supino Reto",
    description: "Exercício de supino reto para peito.",
    image: "",
    instructions: "1. Deite-se no banco com a barra\n2. Segure com pegada média\n3. Desça a barra até o peito\n4. Empurre para cima",
    muscleGroups: ["Peitoral Maior", "Tríceps", "Deltóide"],
    equipment: "Barra",
    difficulty: "Intermediário",
  },
  {
    exerciseId: 25,
    categoryId: 8,
    name: "Supino Inclinado",
    description: "Exercício de supino inclinado para parte superior do peito.",
    image: "",
    instructions: "1. Ajuste o banco a 45 graus\n2. Deite-se e segure a barra\n3. Desça controladamente\n4. Empurre para cima",
    muscleGroups: ["Peitoral Superior", "Tríceps"],
    equipment: "Barra",
    difficulty: "Intermediário",
  },
  {
    exerciseId: 26,
    categoryId: 8,
    name: "Flexão de Braço",
    description: "Exercício de flexão de braço tradicional.",
    image: "",
    instructions: "1. Posicione-se em prancha\n2. Coloque as mãos na largura dos ombros\n3. Desça flexionando os braços\n4. Empurre para cima",
    muscleGroups: ["Peitoral", "Tríceps", "Core"],
    equipment: "Peso corporal",
    difficulty: "Iniciante",
  },
  {
    exerciseId: 27,
    categoryId: 9,
    name: "Corrida",
    description: "Exercício de corrida para cardio.",
    image: "",
    instructions: "1. Mantenha postura ereta\n2. Aterrisse com o meio do pé\n3. Mantenha cadência constante\n4. Controle a respiração",
    muscleGroups: ["Sistema Cardiovascular"],
    equipment: "Esteira",
    difficulty: "Iniciante",
  },
  {
    exerciseId: 28,
    categoryId: 9,
    name: "Bicicleta Ergométrica",
    description: "Exercício de bicicleta para cardio.",
    image: "",
    instructions: "1. Ajuste a altura do selim\n2. Mantenha as costas retas\n3. Pedale com cadência constante\n4. Varie a resistência",
    muscleGroups: ["Sistema Cardiovascular", "Quadríceps"],
    equipment: "Bicicleta Ergométrica",
    difficulty: "Iniciante",
  },
  {
    exerciseId: 29,
    categoryId: 9,
    name: "Burpee",
    description: "Exercício funcional completo para cardio.",
    image: "",
    instructions: "1. Agache e apoie as mãos no chão\n2. Jogue os pés para trás\n3. Faça uma flexão\n4. Volte agachado e salte",
    muscleGroups: ["Corpo Todo", "Sistema Cardiovascular"],
    equipment: "Peso corporal",
    difficulty: "Avançado",
  },
];

const treinningPlans = [
  {
    treinningPlanId: 1,
    name: "Iniciante - Corpo Todo",
    description: "Plano ideal para iniciantes que querem trabalhar o corpo inteiro com exercícios básicos.",
    exercises: [
      { exerciseId: 1, sets: 3, reps: 12 }, // Agachamento
      { exerciseId: 9, sets: 3, reps: 10 }, // Rosca Direta
      { exerciseId: 26, sets: 3, reps: 8 }, // Flexão
      { exerciseId: 18, sets: 3, reps: 15 }, // Abdominal
      { exerciseId: 6, sets: 3, reps: 15 }, // Panturrilha
    ],
    restTime: 60,
    type: "Força",
    intensity: "Baixo",
    duration: 45,
    recommendedDays: ["Segunda", "Quarta", "Sexta"],
    goal: "Condicionamento físico geral e aprendizado dos movimentos básicos",
    level: "Iniciante",
    createdAt: new Date().toISOString(),
  },
  {
    treinningPlanId: 2,
    name: "Hipertrofia - Membros Superiores",
    description: "Foco no desenvolvimento dos músculos dos braços, ombros e tórax para ganho de massa.",
    exercises: [
      { exerciseId: 24, sets: 4, reps: 8 }, // Supino Reto
      { exerciseId: 25, sets: 4, reps: 10 }, // Supino Inclinado
      { exerciseId: 16, sets: 4, reps: 10 }, // Desenvolvimento
      { exerciseId: 15, sets: 4, reps: 12 }, // Elevação Lateral
      { exerciseId: 9, sets: 4, reps: 8 }, // Rosca Direta
      { exerciseId: 10, sets: 4, reps: 10 }, // Rosca Martelo
      { exerciseId: 12, sets: 4, reps: 10 }, // Tríceps Testa
      { exerciseId: 14, sets: 4, reps: 12 }, // Tríceps Pulley
    ],
    restTime: 90,
    type: "Hipertrofia",
    intensity: "Alto",
    duration: 75,
    recommendedDays: ["Terça", "Quinta", "Sábado"],
    goal: "Ganho de massa muscular nos membros superiores",
    level: "Intermediário",
    createdAt: new Date().toISOString(),
  },
  {
    treinningPlanId: 3,
    name: "Funcional - Membros Inferiores",
    description: "Treino focado em força funcional e desenvolvimento das pernas e glúteos.",
    exercises: [
      { exerciseId: 1, sets: 4, reps: 12 }, // Agachamento
      { exerciseId: 2, sets: 4, reps: 10 }, // Avanço
      { exerciseId: 3, sets: 4, reps: 12 }, // Afundo
      { exerciseId: 5, sets: 4, reps: 8 }, // Stiff
      { exerciseId: 4, sets: 4, reps: 15 }, // Leg Press
      { exerciseId: 6, sets: 4, reps: 20 }, // Panturrilha
    ],
    restTime: 75,
    type: "Funcional",
    intensity: "Alto",
    duration: 60,
    recommendedDays: ["Segunda", "Quinta"],
    goal: "Força funcional e desenvolvimento dos membros inferiores",
    level: "Intermediário",
    createdAt: new Date().toISOString(),
  },
  {
    treinningPlanId: 4,
    name: "Cardio HIIT",
    description: "Treino intervalado de alta intensidade para queima de gordura e condicionamento.",
    exercises: [
      { exerciseId: 29, sets: 4, reps: 10 }, // Burpee
      { exerciseId: 1, sets: 4, reps: 20 }, // Agachamento
      { exerciseId: 26, sets: 4, reps: 15 }, // Flexão
      { exerciseId: 19, sets: 4, reps: 30 }, // Prancha (segundos)
      { exerciseId: 27, sets: 1, reps: 300 }, // Corrida (segundos)
    ],
    restTime: 30,
    type: "Cardio",
    intensity: "Alto",
    duration: 30,
    recommendedDays: ["Terça", "Quinta", "Sábado"],
    goal: "Queima de gordura e melhora do condicionamento cardiovascular",
    level: "Avançado",
    createdAt: new Date().toISOString(),
  },
  {
    treinningPlanId: 5,
    name: "Mobilidade e Flexibilidade",
    description: "Treino focado em alongamento, mobilidade articular e recuperação.",
    exercises: [
      { exerciseId: 19, sets: 3, reps: 45 }, // Prancha (segundos)
      { exerciseId: 20, sets: 3, reps: 12 }, // Oblíquo
      { exerciseId: 6, sets: 3, reps: 20 }, // Panturrilha (alongamento)
    ],
    restTime: 45,
    type: "Mobilidade",
    intensity: "Baixo",
    duration: 30,
    recommendedDays: ["Domingo"],
    goal: "Melhora da flexibilidade e recuperação muscular",
    level: "Iniciante",
    createdAt: new Date().toISOString(),
  },
  {
    treinningPlanId: 6,
    name: "Push-Pull - Costas e Peito",
    description: "Divisão clássica trabalhando músculos que empurram e puxam.",
    exercises: [
      { exerciseId: 24, sets: 4, reps: 8 }, // Supino Reto
      { exerciseId: 21, sets: 4, reps: 10 }, // Puxada Frontal
      { exerciseId: 25, sets: 4, reps: 10 }, // Supino Inclinado
      { exerciseId: 22, sets: 4, reps: 8 }, // Remada Curvada
      { exerciseId: 26, sets: 3, reps: 12 }, // Flexão
      { exerciseId: 23, sets: 3, reps: 12 }, // Remada Unilateral
    ],
    restTime: 90,
    type: "Força",
    intensity: "Médio",
    duration: 70,
    recommendedDays: ["Segunda", "Quarta", "Sexta"],
    goal: "Desenvolvimento equilibrado de peito e costas",
    level: "Intermediário",
    createdAt: new Date().toISOString(),
  },
];

//  variavel para mostrar os treinos que o usuário já fez
const userWorkouts = [
  {
    workoutId: 1,
    date: "2024-07-25",
    duration: 45,
    exercises: [
      { exerciseId: 1, sets: 3, reps: 12 },
      { exerciseId: 9, sets: 3, reps: 10 },
      { exerciseId: 26, sets: 3, reps: 8 },
    ],
    notes: "Primeiro treino completo! Me senti bem durante toda a execução.",
    rating: 4,
    planId: 1,
  },
  {
    workoutId: 2,
    date: "2024-07-23",
    duration: 50,
    exercises: [
      { exerciseId: 24, sets: 4, reps: 8 },
      { exerciseId: 21, sets: 4, reps: 10 },
      { exerciseId: 16, sets: 4, reps: 10 },
    ],
    notes: "Treino intenso, consegui aumentar a carga no supino.",
    rating: 5,
    planId: 2,
  },
  {
    workoutId: 3,
    date: "2024-07-20",
    duration: 35,
    exercises: [
      { exerciseId: 29, sets: 4, reps: 10 },
      { exerciseId: 1, sets: 4, reps: 20 },
      { exerciseId: 19, sets: 4, reps: 30 },
    ],
    notes: "HIIT muito desafiador, mas me senti energizado depois.",
    rating: 4,
    planId: 4,
  },
];

// variavel para mostrar o nome do usuario, os treinos, as ultimas medias(peso kg, altura cm, idade anos), o plano de treino e vercimento do treino
const users = [
  {
    userId: 1,
    name: "Carlos Duarte",
    email: "carlos@duarte.app",
    workouts: userWorkouts,
    latestMetrics: {
      weight: 78.5,
      height: 175,
      age: 30,
      bmi: 25.6,
      bodyFat: 15.2,
      muscleMass: 65.8,
    },
    trainingPlan: {
      treinningPlanIds: [1, 2, 6],
      observations: "Focando em ganho de massa muscular com boa forma.",
    },
    goals: {
      targetWeight: 82,
      targetBodyFat: 12,
      targetDate: "2024-12-31",
      weeklyWorkouts: 4,
    },
    preferences: {
      preferredWorkoutTime: "manhã",
      restDays: ["Domingo"],
      notifications: true,
      units: "metric", // metric ou imperial
    },
    history: {
      workouts: [
        {
          date: "2024-07-25",
          workoutId: 1,
          time: "07:30",
          duration: 45,
          rating: 4,
        },
        {
          date: "2024-07-23",
          workoutId: 2,
          time: "18:00",
          duration: 50,
          rating: 5,
        },
        {
          date: "2024-07-20",
          workoutId: 3,
          time: "08:00",
          duration: 35,
          rating: 4,
        },
      ],
      achievements: [
        {
          id: 1,
          title: "Primeira Semana",
          description: "Complete sua primeira semana de treinos",
          earnedDate: "2024-07-21",
          icon: "medal",
        },
        {
          id: 2,
          title: "Consistência",
          description: "7 treinos consecutivos",
          earnedDate: "2024-07-24",
          icon: "trophy",
        },
      ],
    },
    membership: {
      type: "premium",
      startDate: "2024-07-01",
      endDate: "2025-07-01",
      features: ["unlimited_plans", "advanced_analytics", "personal_trainer"],
    },
  },
];

// Dados adicionais para funcionalidades avançadas
const workoutTemplates = [
  {
    templateId: 1,
    name: "Aquecimento Geral",
    exercises: [
      { exerciseId: 27, sets: 1, reps: 300 }, // 5 min corrida
      { exerciseId: 1, sets: 2, reps: 10 }, // Agachamento
      { exerciseId: 15, sets: 2, reps: 10 }, // Elevação Lateral
    ],
    duration: 15,
    type: "Aquecimento",
  },
  {
    templateId: 2,
    name: "Finalizador Cardio",
    exercises: [
      { exerciseId: 29, sets: 3, reps: 5 }, // Burpee
      { exerciseId: 19, sets: 3, reps: 30 }, // Prancha
    ],
    duration: 10,
    type: "Finalizador",
  },
];

const nutritionPlans = [
  {
    planId: 1,
    name: "Ganho de Massa",
    description: "Plano alimentar para hipertrofia",
    calories: 2800,
    protein: 140,
    carbs: 350,
    fat: 93,
    meals: [
      {
        name: "Café da Manhã",
        foods: ["Aveia", "Banana", "Whey Protein"],
        calories: 450,
      },
      {
        name: "Lanche da Manhã",
        foods: ["Castanhas", "Maçã"],
        calories: 200,
      },
      // ... mais refeições
    ],
  },
];

export { 
  category, 
  exercises, 
  treinningPlans, 
  userWorkouts, 
  users, 
  workoutTemplates, 
  nutritionPlans 
};
