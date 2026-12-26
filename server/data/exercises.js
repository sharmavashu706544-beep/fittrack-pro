const rows = [
  ["Push-up", "Chest", "Bodyweight", "Beginner", "3 x 8-12", "Keep your body straight. Lower your chest near the floor, then push up."],
  ["Dumbbell Bench Press", "Chest", "Dumbbells", "Intermediate", "3 x 8-12", "Lie on a bench. Press the dumbbells up and lower them slowly."],
  ["Lat Pulldown", "Back", "Machine", "Beginner", "3 x 10-12", "Pull the bar to your upper chest. Do not swing your body."],
  ["Dumbbell Row", "Back", "Dumbbells", "Beginner", "3 x 10 each side", "Support one hand on a bench. Pull the weight toward your hip."],
  ["Bodyweight Squat", "Legs", "Bodyweight", "Beginner", "3 x 12-15", "Sit back with your chest up. Keep knees in line with your toes."],
  ["Lunge", "Legs", "Bodyweight", "Beginner", "3 x 10 each leg", "Step forward and lower both knees. Push back to standing."],
  ["Romanian Deadlift", "Legs", "Barbell", "Intermediate", "3 x 8-10", "Push your hips back with a flat back. Feel the stretch, then stand."],
  ["Shoulder Press", "Shoulders", "Dumbbells", "Beginner", "3 x 8-12", "Press the weights overhead. Do not arch your lower back."],
  ["Lateral Raise", "Shoulders", "Dumbbells", "Beginner", "3 x 12-15", "Raise your arms to shoulder height using light weights."],
  ["Biceps Curl", "Arms", "Dumbbells", "Beginner", "3 x 10-12", "Keep elbows close to your body and lift without swinging."],
  ["Triceps Dip", "Arms", "Bench", "Intermediate", "3 x 8-12", "Hold the bench edge. Bend your elbows, then push up."],
  ["Plank", "Core", "Bodyweight", "Beginner", "3 x 20-45 sec", "Hold a straight line from head to heels and keep breathing."],
  ["Crunch", "Core", "Bodyweight", "Beginner", "3 x 12-15", "Lift your shoulders slightly. Do not pull your neck."],
  ["Brisk Walk", "Cardio", "None", "Beginner", "20-30 min", "Walk fast enough to breathe harder but still talk."],
  ["Jumping Jack", "Cardio", "Bodyweight", "Beginner", "3 x 30 sec", "Jump feet apart while raising your arms, then return."],
];

export default rows.map(([name, muscle, equipment, level, sets, steps], i) => ({
  id: i + 1, name, muscle, equipment, level, sets, steps,
}));
