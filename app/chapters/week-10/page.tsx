// app/chapters/week-10/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Week10Chapter() {
  const [showChatbot, setShowChatbot] = useState(false);
  const [selectedText, setSelectedText] = useState('');
  const [messages, setMessages] = useState<Array<{role: string, content: string}>>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);

  const handleTextSelection = () => {
    const selection = window.getSelection()?.toString();
    if (selection && selection.length > 10) {
      setSelectedText(selection);
      setShowChatbot(true);
    }
  };

  const handleSendMessage = async () => {
    if (!input.trim()) return;
    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setLoading(true);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: input, selected_text: selectedText, chapter_id: 'week-10' })
      });
      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.answer }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, there was an error.' }]);
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-purple-900">
      <header className="border-b border-purple-500/20 backdrop-blur-sm bg-black/30 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-purple-400 hover:text-purple-300">← Back to Home</Link>
          <button onClick={() => setShowChatbot(!showChatbot)} className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700">
            {showChatbot ? 'Hide' : 'Show'} AI Assistant
          </button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12 flex gap-8">
        <div className="flex-1">
          <article className="bg-black/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-8" onMouseUp={handleTextSelection}>
            <h1 className="text-4xl font-bold text-white mb-6">Week 10: Training Robots with Reinforcement Learning</h1>
            
            <div className="prose prose-invert max-w-none">
              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Why RL for Robotics?</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Reinforcement Learning (RL) enables robots to learn behaviors through trial and error. Instead of manually programming every motion and decision rule, you define a reward function that specifies what you want the robot to achieve, and let it discover solutions automatically. RL is particularly powerful for complex tasks where analytical solutions are difficult or impossible to derive, such as bipedal locomotion, dexterous manipulation, and dynamic obstacle avoidance.
              </p>

              <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-purple-300 mb-3">Traditional Control vs RL</h3>
                <p className="text-gray-200 mb-3">
                  <strong>Traditional Control:</strong> Engineers manually design control laws (PID controllers, model predictive control). Requires deep understanding of system dynamics. Brittle to changes and disturbances.
                </p>
                <p className="text-gray-200">
                  <strong>Reinforcement Learning:</strong> Robot learns control policy through experience. Automatically adapts to system dynamics. Can discover non-obvious strategies. More robust to variations.
                </p>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">RL Fundamentals</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                RL involves an agent (the robot) that observes the current state of its environment, takes actions based on its policy, receives rewards as feedback, and updates its policy to maximize cumulative reward over time. The goal is to learn a policy—a mapping from states to actions—that maximizes expected return.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-black/60 border border-blue-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-blue-300 mb-2">State Space</h4>
                  <p className="text-gray-300 mb-3">
                    The state represents everything the robot needs to know to make decisions. For a humanoid robot, state might include joint angles (all limb positions), joint velocities (how fast joints are moving), body orientation in space, center of mass position, ground contact forces, and target goal position.
                  </p>
                  <p className="text-sm text-gray-400">High-dimensional: humanoids can have 50+ state variables</p>
                </div>

                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Action Space</h4>
                  <p className="text-gray-300 mb-3">
                    Actions are commands the robot can execute. For position control: target joint angles for each actuator. For torque control: torque commands for each motor. For humanoids with 20+ joints, action space is 20+ dimensional.
                  </p>
                  <p className="text-sm text-gray-400">Continuous actions: values in range [-1, 1] or actual torques</p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Reward Function</h4>
                  <p className="text-gray-300 mb-3">
                    The reward signal guides learning. For walking: +1 for forward progress, -1 for falling, -0.01 for excessive joint torques (energy efficiency), +0.5 for maintaining upright posture. Reward design is critical—poorly designed rewards lead to unintended behaviors.
                  </p>
                  <p className="text-sm text-gray-400">Dense rewards (frequent feedback) learn faster than sparse rewards</p>
                </div>

                <div className="bg-black/60 border border-orange-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-orange-300 mb-2">Policy</h4>
                  <p className="text-gray-300 mb-3">
                    The policy is the decision-making strategy. It maps states to actions. Can be deterministic (always same action for same state) or stochastic (samples actions from probability distribution). Represented by neural networks in deep RL.
                  </p>
                  <p className="text-sm text-gray-400">Policy networks typically have 2-4 hidden layers, 256-512 neurons per layer</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Simulation for RL</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                RL requires thousands to millions of episodes to learn. An episode is one complete task attempt—for walking, from start until falling or reaching goal. Training on real hardware would take years and risk damage. Simulation is essential because it's fast (1000x real-time possible), safe (no hardware damage), parallelizable (run thousands simultaneously), and provides perfect state information.
              </p>

              <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-purple-300 mb-3">Massively Parallel Simulation with Isaac Gym</h3>
                <p className="text-gray-200 mb-3">
                  Isaac Gym (now Isaac Lab) enables GPU-accelerated parallel physics simulation. Instead of simulating one robot at a time on CPU, Isaac Gym simulates thousands of robots simultaneously on GPU. Each robot learns independently, and experiences are aggregated for policy updates.
                </p>
                <p className="text-gray-200 mb-3">
                  Example: Training bipedal walking with 4,096 parallel environments on a single RTX 4090. Each environment runs at 60 fps. This gives 245,760 steps per second of experience—equivalent to 68 hours of real-time experience per second. What would take months on real hardware completes in hours.
                </p>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Popular RL Algorithms for Robotics</h2>
              
              <div className="space-y-4 mb-8">
                <div className="bg-gradient-to-r from-blue-900/50 to-green-900/50 border border-blue-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-blue-300 mb-3">PPO (Proximal Policy Optimization)</h3>
                  <p className="text-gray-200 mb-3">
                    PPO is currently the most popular algorithm for robot learning. It's stable, sample-efficient, and relatively easy to tune. PPO works by constraining policy updates to small steps, preventing catastrophic policy degradation.
                  </p>
                  <p className="text-gray-200 mb-3"><strong>Best for:</strong> Locomotion tasks (walking, running, climbing), manipulation with position control, tasks requiring exploration</p>
                  <p className="text-sm text-gray-400">Hyperparameters: learning rate 3e-4, clip ratio 0.2, 10 epochs per update</p>
                </div>

                <div className="bg-gradient-to-r from-green-900/50 to-purple-900/50 border border-green-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-green-300 mb-3">SAC (Soft Actor-Critic)</h3>
                  <p className="text-gray-200 mb-3">
                    SAC is an off-policy algorithm that maximizes both reward and entropy (randomness). This encourages exploration and robustness. SAC is more sample-efficient than PPO but requires more tuning.
                  </p>
                  <p className="text-gray-200 mb-3"><strong>Best for:</strong> Manipulation tasks requiring precision, tasks with continuous fine control, environments with complex reward landscapes</p>
                  <p className="text-sm text-gray-400">Uses experience replay buffer to reuse past data</p>
                </div>

                <div className="bg-gradient-to-r from-purple-900/50 to-orange-900/50 border border-purple-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">TD3 (Twin Delayed DDPG)</h3>
                  <p className="text-gray-200 mb-3">
                    TD3 addresses overestimation bias in Q-learning. It uses two Q-networks and delayed policy updates for stability. More complex than PPO but can achieve better final performance.
                  </p>
                  <p className="text-gray-200 mb-3"><strong>Best for:</strong> Tasks requiring very precise control, when you have sufficient simulation time, continuous control in robotics</p>
                  <p className="text-sm text-gray-400">Deterministic policy but adds noise during training</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Sim-to-Real Transfer</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Policies learned in simulation must work on real robots. The sim-to-real gap arises from physics approximations, unmodeled effects (cable friction, actuator backlash), sensor noise differences, and environmental variations. Several strategies bridge this gap:
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-black/60 border border-pink-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-pink-300 mb-2">Domain Randomization</h4>
                  <p className="text-gray-300 mb-3">
                    Vary simulation parameters during training: robot mass ±20%, joint friction 0.01-0.5, floor friction 0.3-1.2, motor strength ±30%, sensor noise levels, control delays 0-50ms. The policy learns to be robust to all these variations, making it more likely to work despite sim-real differences.
                  </p>
                  <p className="text-sm text-gray-400">Most effective single technique for sim-to-real transfer</p>
                </div>

                <div className="bg-black/60 border border-pink-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-pink-300 mb-2">System Identification</h4>
                  <p className="text-gray-300 mb-3">
                    Measure real robot parameters through experiments. Record motor commands and resulting joint angles to estimate inertia, damping, and friction. Update simulation to match measured dynamics. This makes simulation more accurate but requires hardware access.
                  </p>
                  <p className="text-sm text-gray-400">Can reduce sim-real gap by 50-80%</p>
                </div>

                <div className="bg-black/60 border border-pink-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-pink-300 mb-2">Progressive Transfer</h4>
                  <p className="text-gray-300 mb-3">
                    Start with simple tasks in simulation (standing still), deploy to hardware, collect real data, use real data to improve simulation, train on harder tasks, repeat. Each iteration increases task complexity while keeping sim-real gap manageable.
                  </p>
                  <p className="text-sm text-gray-400">Requires less real-world data than pure real-world RL</p>
                </div>

                <div className="bg-black/60 border border-pink-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-pink-300 mb-2">Residual Learning</h4>
                  <p className="text-gray-300 mb-3">
                    Train base policy in simulation, then train residual policy on real hardware that corrects for sim-real differences. Residual policy only learns the corrections needed, requiring much less real data than training from scratch.
                  </p>
                  <p className="text-sm text-gray-400">Combines best of both worlds: sim efficiency + real-world fine-tuning</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Training a Humanoid to Walk</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                As a practical example, training a humanoid to walk using PPO in Isaac Gym typically involves: State (30-50 dimensions): joint angles, velocities, body orientation, angular velocity, target velocity. Actions (12-20 dimensions): target joint positions or torques for legs and arms. Rewards: +velocity in forward direction, -penalty for falling, -energy usage, +staying upright. Training: 4096 parallel environments, 100 million steps (about 6 hours on RTX 4090), then deploy to real robot with domain randomization.
              </p>

              <div className="bg-pink-900/30 border border-pink-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-pink-300 mb-3">Learning Checkpoint</h3>
                <ul className="text-gray-200 space-y-2">
                  <li>✓ Understand RL fundamentals: state, action, reward, policy</li>
                  <li>✓ Know why simulation is essential for robot RL</li>
                  <li>✓ Familiar with PPO, SAC, TD3 algorithms</li>
                  <li>✓ Understand sim-to-real transfer challenges</li>
                  <li>✓ Know domain randomization and other transfer strategies</li>
                  <li>✓ Can design reward functions for robot tasks</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-between mt-12 pt-8 border-t border-purple-500/30">
              <Link href="/chapters/week-9" className="text-purple-400 hover:text-purple-300">← Week 9</Link>
              <Link href="/chapters/week-11" className="text-purple-400 hover:text-purple-300">Next: Week 11 →</Link>
            </div>
          </article>
        </div>

        {showChatbot && (
          <div className="w-96 sticky top-24 h-[calc(100vh-8rem)]">
            <div className="bg-black/60 backdrop-blur-sm border border-blue-500/30 rounded-xl p-6 h-full flex flex-col">
              <h3 className="text-xl font-bold text-blue-300 mb-4">AI Assistant</h3>
              {selectedText && (
                <div className="bg-blue-900/30 border border-blue-500/30 rounded-lg p-3 mb-4">
                  <p className="text-xs text-gray-400 mb-1">Selected text:</p>
                  <p className="text-sm text-gray-200 line-clamp-3">{selectedText}</p>
                  <button onClick={() => setSelectedText('')} className="text-xs text-blue-400 mt-2">Clear</button>
                </div>
              )}
              <div className="flex-1 bg-black/40 rounded-lg p-4 mb-4 overflow-y-auto">
                {messages.length === 0 ? (
                  <p className="text-gray-400 text-sm">Select text or ask questions...</p>
                ) : (
                  <div className="space-y-4">
                    {messages.map((msg, idx) => (
                      <div key={idx} className={msg.role === 'user' ? 'text-right' : 'text-left'}>
                        <div className={`inline-block p-3 rounded-lg ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-gray-700 text-gray-200'}`}>
                          {msg.content}
                        </div>
                      </div>
                    ))}
                    {loading && <div className="text-gray-400 text-sm">Thinking...</div>}
                  </div>
                )}
              </div>
              <div className="flex gap-2">
                <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()} placeholder="Ask..." className="flex-1 bg-black/60 border border-blue-500/30 rounded-lg px-4 py-2 text-white placeholder-gray-500" />
                <button onClick={handleSendMessage} disabled={loading} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50">Send</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}