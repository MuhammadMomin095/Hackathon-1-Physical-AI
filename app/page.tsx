// app/page.tsx
import Link from 'next/link';

export default function Home() {
  const weeks = [
    { id: 'week-1-2', title: 'Weeks 1-2: Introduction to Physical AI', topics: 'Foundations, embodied intelligence, sensor systems' },
    { id: 'week-3', title: 'Week 3: ROS 2 Architecture', topics: 'Core concepts, nodes, topics, services' },
    { id: 'week-4', title: 'Week 4: ROS 2 Python Development', topics: 'Building packages, rclpy, launch files' },
    { id: 'week-5', title: 'Week 5: ROS 2 Advanced Topics', topics: 'Actions, parameters, lifecycle nodes' },
    { id: 'week-6', title: 'Week 6: Gazebo Simulation Setup', topics: 'Environment setup, URDF, SDF formats' },
    { id: 'week-7', title: 'Week 7: Physics & Sensor Simulation', topics: 'Physics engines, sensor plugins, Unity integration' },
    { id: 'week-8', title: 'Week 8: NVIDIA Isaac SDK', topics: 'Isaac Sim, Omniverse, synthetic data' },
    { id: 'week-9', title: 'Week 9: Isaac ROS & Perception', topics: 'VSLAM, computer vision, perception pipelines' },
    { id: 'week-10', title: 'Week 10: Reinforcement Learning', topics: 'RL for robotics, sim-to-real transfer' },
    { id: 'week-11', title: 'Week 11: Humanoid Kinematics', topics: 'Forward/inverse kinematics, dynamics' },
    { id: 'week-12', title: 'Week 12: Bipedal Locomotion', topics: 'Balance control, gait generation, manipulation' },
    { id: 'week-13', title: 'Week 13: Conversational Robotics', topics: 'GPT integration, speech recognition, multi-modal interaction' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <header className="border-b border-purple-500/20 backdrop-blur-sm bg-black/30">
        <div className="container mx-auto px-6 py-6">
          <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
            Physical AI & Humanoid Robotics Textbook
          </h1>
          <p className="text-gray-300 mt-2">AI Systems in the Physical World - Embodied Intelligence</p>
        </div>
      </header>

      <section className="container mx-auto px-6 py-12">
        <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 rounded-2xl p-8 border border-purple-500/30 backdrop-blur-sm mb-12">
          <h2 className="text-3xl font-bold text-white mb-4">
            Bridging the Digital Brain and Physical Body
          </h2>
          <p className="text-gray-200 text-lg mb-6">
            Master the complete journey from ROS 2 fundamentals to advanced humanoid robotics with NVIDIA Isaac and conversational AI integration.
          </p>
          <Link 
            href="/chapters/week-1-2" 
            className="inline-block bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-3 rounded-lg font-semibold hover:scale-105 transition-transform"
          >
            Start Learning →
          </Link>
        </div>

        <h2 className="text-3xl font-bold text-white mb-8">13-Week Course Structure</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {weeks.map((week, idx) => (
            <Link
              key={week.id}
              href={`/chapters/${week.id}`}
              className="bg-black/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-6 hover:border-purple-500/60 transition-all hover:scale-[1.02] group"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="bg-purple-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold">
                  {idx + 1}
                </span>
                <h3 className="text-lg font-bold text-purple-300 group-hover:text-purple-200">
                  {week.title}
                </h3>
              </div>
              <p className="text-gray-400 text-sm">{week.topics}</p>
            </Link>
          ))}
        </div>
      </section>

      <footer className="border-t border-purple-500/20 mt-20">
        <div className="container mx-auto px-6 py-8 text-center text-gray-400">
          <p>Physical AI & Humanoid Robotics - Complete Course Textbook</p>
        </div>
      </footer>
    </div>
  );
}