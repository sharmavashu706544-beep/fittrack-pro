const exercises = [
  ["pushup", "Push-up", "Chest", "3 x 8-12", "Keep your body straight. Lower your chest, then push up."],
  ["bench", "Dumbbell Bench Press", "Chest", "3 x 8-12", "Press the dumbbells up and lower them slowly."],
  ["pulldown", "Lat Pulldown", "Back", "3 x 10-12", "Pull the bar to your upper chest without swinging."],
  ["row", "Dumbbell Row", "Back", "3 x 10 each side", "Keep your back flat. Pull the weight toward your hip."],
  ["squat", "Bodyweight Squat", "Legs", "3 x 12-15", "Sit back with your chest up, then stand."],
  ["lunge", "Lunge", "Legs", "3 x 10 each leg", "Step forward, lower both knees, then push back."],
  ["deadlift", "Romanian Deadlift", "Legs", "3 x 8-10", "Push your hips back with a flat back, then stand."],
  ["press", "Shoulder Press", "Shoulders", "3 x 8-12", "Press overhead without arching your lower back."],
  ["raise", "Lateral Raise", "Shoulders", "3 x 12-15", "Raise light weights to shoulder height."],
  ["curl", "Biceps Curl", "Arms", "3 x 10-12", "Keep elbows close to your body and do not swing."],
  ["dip", "Triceps Dip", "Arms", "3 x 8-12", "Hold the bench edge, bend your elbows, then push up."],
  ["plank", "Plank", "Core", "3 x 20-45 sec", "Hold a straight line and keep breathing."],
  ["crunch", "Crunch", "Core", "3 x 12-15", "Lift your shoulders. Do not pull your neck."],
  ["walk", "Brisk Walk", "Cardio", "20-30 min", "Walk fast but still able to talk."],
  ["jack", "Jumping Jack", "Cardio", "3 x 30 sec", "Jump feet apart while raising your arms."],
].map(([id, name, muscle, sets, steps]) => ({ id, name, muscle, sets, steps }));

export default exercises;
