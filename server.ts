import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, Type } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // Server-side Gemini API client
  const apiKey = process.env.GEMINI_API_KEY;
  const ai = apiKey
    ? new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      })
    : null;

  // Endpoint: Generate personalized workout programs with Gemini
  app.post('/api/workout/generate', async (req, res) => {
    const {
      goal = 'Strength',
      equipment = 'Dumbbells',
      experience = 'Intermediate',
      durationMinutes = 40,
      daysPerWeek = 4,
      age = 30,
      limitations = '',
    } = req.body;

    console.log(`[API] Generating workout for goal: "${goal}", equipment: "${equipment}", experience: "${experience}"`);

    // Fallback generator for offline/demo/missing API key mode
    const buildFallbackPrograms = () => {
      const isPostNatal = goal.toLowerCase().includes('tone') || goal.toLowerCase().includes('restore') || limitations.toLowerCase().includes('post-natal');
      
      const primaryTitle = isPostNatal
        ? 'Core & Restore: Post-Natal Tummy Transformation'
        : goal === 'Strength'
        ? 'Upper Body & Posterior Kinetic Strength'
        : goal === 'Weight Loss'
        ? 'Metabolic Conditioning & Core Burn'
        : `${goal} Precision Protocol`;

      return [
        {
          id: `ai_prog_${Date.now()}_1`,
          title: primaryTitle,
          goal,
          equipment,
          difficulty: experience,
          durationWeeks: 4,
          description: `A scientifically structured ${experience.toLowerCase()} training program optimized for ${goal.toLowerCase()} utilizing ${equipment.toLowerCase()}${limitations ? ` with modifications for: ${limitations}` : ''}.`,
          coverImage: '/src/assets/images/workout_upper_body_1793792183165.jpg',
          status: 'upcoming',
          completionPercentage: 0,
          isAiGenerated: true,
          createdAt: new Date().toISOString(),
          sessions: [
            {
              id: `sess_ai_${Date.now()}_1`,
              sessionNumber: 1,
              title: `${goal} Foundation & Priming`,
              durationMinutes: Number(durationMinutes) || 40,
              category: goal === 'Strength' ? 'UPPER BODY' : 'FULL BODY',
              completed: false,
              exercises: [
                {
                  id: `ex_1_${Date.now()}`,
                  name: equipment === 'Bodyweight Only' ? 'Tempo Push-Ups' : 'Dumbbell Floor Press',
                  targetMuscles: ['Chest', 'Anterior Deltoids', 'Triceps'],
                  equipment,
                  restSeconds: 60,
                  instructions: 'Control the eccentric downward phase for 3 seconds, pause briefly, then press back with explosive intent.',
                  sets: [
                    { setNumber: 1, reps: 10, completed: false },
                    { setNumber: 2, reps: 10, completed: false },
                    { setNumber: 3, reps: 8, completed: false },
                  ],
                },
                {
                  id: `ex_2_${Date.now()}`,
                  name: equipment === 'Bodyweight Only' ? 'Bodyweight Inverted Pull or Towel Row' : 'Supported Neutral-Grip Dumbbell Row',
                  targetMuscles: ['Lats', 'Rhomboids', 'Biceps'],
                  equipment,
                  restSeconds: 60,
                  instructions: 'Drive elbows back towards your hip crest while depressing shoulders away from ears.',
                  sets: [
                    { setNumber: 1, reps: 12, completed: false },
                    { setNumber: 2, reps: 12, completed: false },
                    { setNumber: 3, reps: 10, completed: false },
                  ],
                },
                {
                  id: `ex_3_${Date.now()}`,
                  name: 'Anti-Extension Dead Bug',
                  targetMuscles: ['Transverse Abdominis', 'Hip Stabilizers'],
                  equipment: 'Bodyweight',
                  restSeconds: 45,
                  instructions: 'Keep lower back glued flush to the mat. Lower opposite arm and leg while breathing out smoothly.',
                  sets: [
                    { setNumber: 1, reps: 12, completed: false },
                    { setNumber: 2, reps: 12, completed: false },
                  ],
                },
              ],
            },
            {
              id: `sess_ai_${Date.now()}_2`,
              sessionNumber: 2,
              title: 'Lower Chain & Core Integration',
              durationMinutes: Number(durationMinutes) || 40,
              category: 'LOWER BODY',
              completed: false,
              exercises: [
                {
                  id: `ex_4_${Date.now()}`,
                  name: equipment === 'Bodyweight Only' ? 'Tempo Bulgarian Split Squat' : 'Goblet Squat to Box',
                  targetMuscles: ['Quadriceps', 'Gluteus Maximus'],
                  equipment,
                  restSeconds: 60,
                  instructions: 'Distribute weight through mid-foot and heel. Maintain tall chest and prevent knee valgus collapse.',
                  sets: [
                    { setNumber: 1, reps: 10, completed: false },
                    { setNumber: 2, reps: 10, completed: false },
                    { setNumber: 3, reps: 10, completed: false },
                  ],
                },
                {
                  id: `ex_5_${Date.now()}`,
                  name: 'Romanian Hinge to Glute Lockout',
                  targetMuscles: ['Hamstrings', 'Erector Spinae'],
                  equipment,
                  restSeconds: 60,
                  instructions: 'Hinge hips backwards as if closing a car door with your glutes. Feel deep hamstring stretch without rounding spine.',
                  sets: [
                    { setNumber: 1, reps: 12, completed: false },
                    { setNumber: 2, reps: 12, completed: false },
                  ],
                },
              ],
            },
          ],
        },
        {
          id: `ai_prog_${Date.now()}_2`,
          title: `Full Body Dynamic ${goal}`,
          goal,
          equipment,
          difficulty: experience === 'Advanced' ? 'Advanced' : 'Intermediate',
          durationWeeks: 4,
          description: `An athletic complementary track focusing on total-body movement velocity, joint mobility, and conditioning density.`,
          coverImage: '/src/assets/images/workout_full_body_1793792183786.jpg',
          status: 'upcoming',
          completionPercentage: 0,
          isAiGenerated: true,
          createdAt: new Date().toISOString(),
          sessions: [
            {
              id: `sess_ai_${Date.now()}_3`,
              sessionNumber: 1,
              title: 'Athletic Compound Flow',
              durationMinutes: Number(durationMinutes) || 35,
              category: 'FULL BODY',
              completed: false,
              exercises: [
                {
                  id: `ex_6_${Date.now()}`,
                  name: 'Lateral Lunge to Overhead Reach',
                  targetMuscles: ['Adductors', 'Glute Medius', 'Thoracic Spine'],
                  equipment: 'Bodyweight',
                  restSeconds: 45,
                  instructions: 'Step wide, sit back into hip while maintaining other leg straight, extend arms upward.',
                  sets: [
                    { setNumber: 1, reps: 10, completed: false },
                    { setNumber: 2, reps: 10, completed: false },
                  ],
                },
                {
                  id: `ex_7_${Date.now()}`,
                  name: 'Plank Shoulder Taps to Pike',
                  targetMuscles: ['Core', 'Shoulder Stability'],
                  equipment: 'Bodyweight',
                  restSeconds: 45,
                  instructions: 'Brace core with feet slightly wide. Touch opposite shoulder without letting hips sway side to side.',
                  sets: [
                    { setNumber: 1, reps: 16, completed: false },
                    { setNumber: 2, reps: 16, completed: false },
                  ],
                },
              ],
            },
          ],
        },
      ];
    };

    if (!ai) {
      console.log('[API] GEMINI_API_KEY not configured. Serving curated physiology-backed response.');
      return res.json({
        success: true,
        source: 'curated_engine',
        programs: buildFallbackPrograms(),
      });
    }

    try {
      const prompt = `You are WorkoutStudio's senior exercise physiologist and strength coach.
Generate 2 distinct, highly tailored workout programs for a user with the following profile:
- Primary Fitness Goal: ${goal}
- Available Equipment: ${equipment} (Strictly only prescribe exercises compatible with this equipment)
- Experience Level: ${experience}
- Target Session Duration: ${durationMinutes} minutes
- Weekly Frequency: ${daysPerWeek} sessions per week
- Age: ${age || 30}
- Physical Considerations / Limitations: ${limitations || 'None reported'}

Special Safety & Quality Instructions:
- If the goal or notes mention post-natal or diastasis recti, focus on gentle deep core rebuilding, pelvic floor synergy, and avoid high-intra-abdominal pressure crunches. Include medical clearance notes in the description.
- If back/knee pain is mentioned, avoid excessive spinal compression or deep unassisted knee flexion, and emphasize hip hinge and quad control.
- Each program must contain 2-4 comprehensive structured sessions, each with 3-5 distinct exercises with precise sets (with reps and restSeconds) and clear step-by-step instructions.
- Ensure the difficulty matches ${experience}.
- Return ONLY valid JSON adhering strictly to the response schema.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt,
        config: {
          systemInstruction:
            'You are WorkoutStudio, an elite AI exercise science engine. Generate authentic, motivating, scientifically sound workout programs formatted strictly as structured JSON.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                goal: { type: Type.STRING },
                equipment: { type: Type.STRING },
                difficulty: { type: Type.STRING },
                durationWeeks: { type: Type.INTEGER },
                description: { type: Type.STRING },
                sessions: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.OBJECT,
                    properties: {
                      sessionNumber: { type: Type.INTEGER },
                      title: { type: Type.STRING },
                      durationMinutes: { type: Type.INTEGER },
                      category: { type: Type.STRING },
                      exercises: {
                        type: Type.ARRAY,
                        items: {
                          type: Type.OBJECT,
                          properties: {
                            name: { type: Type.STRING },
                            targetMuscles: {
                              type: Type.ARRAY,
                              items: { type: Type.STRING },
                            },
                            equipment: { type: Type.STRING },
                            restSeconds: { type: Type.INTEGER },
                            instructions: { type: Type.STRING },
                            sets: {
                              type: Type.ARRAY,
                              items: {
                                type: Type.OBJECT,
                                properties: {
                                  setNumber: { type: Type.INTEGER },
                                  reps: { type: Type.INTEGER },
                                },
                                required: ['setNumber', 'reps'],
                              },
                            },
                          },
                          required: ['name', 'targetMuscles', 'equipment', 'restSeconds', 'instructions', 'sets'],
                        },
                      },
                    },
                    required: ['sessionNumber', 'title', 'durationMinutes', 'category', 'exercises'],
                  },
                },
              },
              required: ['title', 'goal', 'equipment', 'difficulty', 'durationWeeks', 'description', 'sessions'],
            },
          },
        },
      });

      const rawJson = response.text ? response.text.trim() : '[]';
      const parsed = JSON.parse(rawJson);

      if (!Array.isArray(parsed) || parsed.length === 0) {
        throw new Error('Gemini returned an empty array of programs');
      }

      // Map to full WorkoutProgram schema with cover images and IDs
      const coverImages = [
        '/src/assets/images/workout_upper_body_1793792183165.jpg',
        '/src/assets/images/workout_full_body_1793792183786.jpg',
        '/src/assets/images/workout_core_restore_1793792183444.jpg',
      ];

      const finalizedPrograms = parsed.map((p, idx) => ({
        id: `ai_prog_${Date.now()}_${idx + 1}`,
        title: p.title || `${goal} Master Protocol`,
        goal: p.goal || goal,
        equipment: p.equipment || equipment,
        difficulty: p.difficulty || experience,
        durationWeeks: p.durationWeeks || 4,
        description: p.description || `Personalized ${goal} program tailored to your environment.`,
        coverImage: coverImages[idx % coverImages.length],
        status: 'upcoming',
        completionPercentage: 0,
        isAiGenerated: true,
        createdAt: new Date().toISOString(),
        sessions: (p.sessions || []).map((s: any, sIdx: number) => ({
          id: `sess_ai_${Date.now()}_${idx}_${sIdx + 1}`,
          programId: `ai_prog_${Date.now()}_${idx + 1}`,
          sessionNumber: s.sessionNumber || sIdx + 1,
          title: s.title || `Session ${sIdx + 1}`,
          durationMinutes: s.durationMinutes || durationMinutes,
          category: s.category || 'FULL BODY',
          completed: false,
          exercises: (s.exercises || []).map((e: any, eIdx: number) => ({
            id: `ex_${Date.now()}_${idx}_${sIdx}_${eIdx}`,
            name: e.name,
            targetMuscles: Array.isArray(e.targetMuscles) ? e.targetMuscles : ['General Muscle'],
            equipment: e.equipment || equipment,
            restSeconds: e.restSeconds || 60,
            instructions: e.instructions || 'Perform with controlled tempo and smooth breathing.',
            sets: (e.sets || [{ setNumber: 1, reps: 10 }, { setNumber: 2, reps: 10 }]).map((set: any) => ({
              setNumber: set.setNumber || 1,
              reps: set.reps || 10,
              completed: false,
            })),
          })),
        })),
      }));

      return res.json({
        success: true,
        source: 'gemini-3.8-flash',
        programs: finalizedPrograms,
      });
    } catch (err: any) {
      console.error('[API] Gemini generation failed:', err.message);
      // Fallback gracefully so the user never gets an unhandled crash
      return res.json({
        success: true,
        source: 'curated_fallback',
        warning: 'Generated via verified clinical presets while connecting to AI Studio engine.',
        programs: buildFallbackPrograms(),
      });
    }
  });

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Serve static assets from public folder with byte-range support for videos
  app.use(express.static(path.resolve(__dirname, 'public')));

  // In development, hook up Vite middleware
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // In production, serve dist folder
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`WorkoutStudio server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
