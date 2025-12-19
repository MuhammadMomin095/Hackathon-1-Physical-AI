// app/chapters/week-11/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Week11Chapter() {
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
        body: JSON.stringify({ question: input, selected_text: selectedText, chapter_id: 'week-11' })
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
            <h1 className="text-4xl font-bold text-white mb-6">Week 11: Humanoid Robot Kinematics and Dynamics</h1>
            
            <div className="prose prose-invert max-w-none">
              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Forward Kinematics</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Forward kinematics (FK) computes the position and orientation of a robot's end-effector (like a hand or foot) given the joint angles. For a humanoid arm, if you know the shoulder angle, elbow angle, and wrist angle, FK calculates where the hand is in 3D space. This is the easier problem compared to inverse kinematics because the relationship is direct and always has a unique solution.
              </p>

              <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-purple-300 mb-3">Transformation Matrices</h3>
                <p className="text-gray-200">
                  FK uses homogeneous transformation matrices to represent position and orientation. Each joint adds a transformation. By multiplying these transformations together in sequence, we get the final end-effector pose. This mathematical framework allows us to model complex articulated robots with many joints.
                </p>
              </div>

              <div className="space-y-4 mb-8">
                <div className="bg-black/60 border border-blue-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-blue-300 mb-2">Denavit-Hartenberg (DH) Convention</h4>
                  <p className="text-gray-300 mb-3">
                    DH parameters are a standard way to describe robot link geometry. Four parameters per joint define the relationship between consecutive coordinate frames: link length (distance along x-axis), link twist (rotation around x-axis), link offset (distance along z-axis), and joint angle (rotation around z-axis). DH convention simplifies the math and makes FK systematic.
                  </p>
                  <p className="text-sm text-gray-400">Used universally in robotics for kinematic analysis</p>
                </div>

                <div className="bg-black/60 border border-blue-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-blue-300 mb-2">Homogeneous Transformations</h4>
                  <p className="text-gray-300 mb-3">
                    A 4x4 matrix represents both rotation (3x3 submatrix) and translation (3x1 vector). This unified representation allows us to compose multiple transformations with simple matrix multiplication. Each joint's transformation is multiplied to get the cumulative effect from base to end-effector.
                  </p>
                  <p className="text-sm text-gray-400">Matrix multiplication is associative but not commutative (order matters)</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Inverse Kinematics (IK)</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Inverse kinematics solves the opposite problem: given a desired end-effector position and orientation, what joint angles are needed to reach it? IK is much harder than FK because multiple solutions may exist (redundancy), no solution may exist (unreachable position), or the math may be analytically unsolvable for complex robots. IK is essential for motion planning—you specify where the hand should go, and IK computes the joint trajectories.
              </p>

              <div className="grid md:grid-cols-2 gap-4 my-8">
                <div className="bg-gradient-to-br from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Analytical IK</h4>
                  <p className="text-gray-300 text-sm mb-3">
                    For simple robots with specific geometries (6-axis manipulators, simple humanoid legs), closed-form solutions exist. These are exact mathematical formulas that directly compute joint angles. Fast and deterministic but only available for special cases.
                  </p>
                  <p className="text-xs text-gray-400">Example: 6-DOF robot arms often have analytical solutions</p>
                </div>

                <div className="bg-gradient-to-br from-pink-900/50 to-blue-900/50 border border-pink-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-pink-300 mb-2">Numerical IK</h4>
                  <p className="text-gray-300 text-sm mb-3">
                    Iterative optimization methods that gradually adjust joint angles to minimize error between current and target pose. Methods include Jacobian pseudo-inverse, damped least squares, and nonlinear optimization. Slower but work for any robot configuration.
                  </p>
                  <p className="text-xs text-gray-400">May converge to local minima or fail to converge</p>
                </div>

                <div className="bg-gradient-to-br from-blue-900/50 to-green-900/50 border border-blue-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-blue-300 mb-2">Learning-Based IK</h4>
                  <p className="text-gray-300 text-sm mb-3">
                    Neural networks trained on data to predict joint angles from desired poses. Very fast inference once trained. Can handle complex constraints and optimize for multiple objectives simultaneously. Increasingly popular for humanoids.
                  </p>
                  <p className="text-xs text-gray-400">Requires large dataset but achieves real-time performance</p>
                </div>

                <div className="bg-gradient-to-br from-green-900/50 to-orange-900/50 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Redundancy Resolution</h4>
                  <p className="text-gray-300 text-sm mb-3">
                    Humanoids are redundant—more degrees of freedom than needed for positioning. This allows optimizing secondary objectives like avoiding joint limits, minimizing energy, or maintaining balance while reaching the target.
                  </p>
                  <p className="text-xs text-gray-400">Null-space optimization for secondary tasks</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Jacobian and Velocity Control</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                The Jacobian matrix relates joint velocities to end-effector velocity. It's the derivative of forward kinematics. If you want the hand to move at a certain velocity in Cartesian space, the Jacobian tells you what joint velocities are needed. This enables velocity-level control which is smoother than position control and better for tasks requiring force control or compliant interaction.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Velocity Kinematics</h4>
                  <p className="text-gray-300 mb-3">
                    The Jacobian J relates joint velocity (q̇) to end-effector velocity (v): v = J(q)q̇. To achieve desired end-effector velocity, compute required joint velocity: q̇ = J⁻¹v. When J is not square or singular, use pseudo-inverse: q̇ = J⁺v.
                  </p>
                  <p className="text-sm text-gray-400">Jacobian dimension: 6 x number of joints (for 6DOF end-effector)</p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Singularity Analysis</h4>
                  <p className="text-gray-300 mb-3">
                    Singularities occur when Jacobian loses rank (determinant becomes zero). At singularities, the robot loses mobility in some directions—cannot generate certain end-effector motions no matter what joint velocities are commanded. Must be avoided or handled carefully.
                  </p>
                  <p className="text-sm text-gray-400">Example: arm fully extended loses ability to extend further</p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Force Transmission</h4>
                  <p className="text-gray-300 mb-3">
                    Jacobian transpose relates joint torques to end-effector forces: τ = J^T F. If you want to apply force F at the end-effector, this tells you what torques each joint should produce. Critical for force control and manipulation tasks.
                  </p>
                  <p className="text-sm text-gray-400">Principle of virtual work: power in = power out</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Robot Dynamics</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Robot dynamics relates forces/torques to motion. While kinematics deals with position and velocity, dynamics includes acceleration and forces. The equation of motion describes how joint torques cause robot motion, accounting for inertia, Coriolis and centrifugal effects, gravity, and friction. Understanding dynamics is essential for accurate control, trajectory planning, and force control.
              </p>

              <div className="bg-blue-900/30 border border-blue-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-blue-300 mb-3">Equation of Motion</h3>
                <p className="text-gray-200 mb-3">
                  The dynamics are captured by: τ = M(q)q̈ + C(q,q̇)q̇ + G(q) + F(q̇)
                </p>
                <ul className="text-gray-300 space-y-2 ml-4">
                  <li>• <strong>M(q):</strong> Mass/inertia matrix (depends on configuration)</li>
                  <li>• <strong>C(q,q̇):</strong> Coriolis and centrifugal terms (velocity-dependent forces)</li>
                  <li>• <strong>G(q):</strong> Gravity vector (position-dependent forces)</li>
                  <li>• <strong>F(q̇):</strong> Friction forces (velocity-dependent resistance)</li>
                </ul>
              </div>

              <div className="space-y-4 mb-8">
                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Forward Dynamics</h4>
                  <p className="text-gray-300">
                    Given joint torques τ, compute resulting accelerations q̈: q̈ = M⁻¹(τ - C(q,q̇)q̇ - G(q) - F(q̇)). Used in simulation—you apply torques and simulate how robot moves. Computationally expensive due to matrix inversion.
                  </p>
                </div>

                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Inverse Dynamics</h4>
                  <p className="text-gray-300">
                    Given desired motion (q, q̇, q̈), compute required torques τ. Used in control—you plan a trajectory and compute feedforward torques needed to execute it. More efficient than forward dynamics. Enables model-based control.
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Whole-Body Control</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Humanoid robots have many degrees of freedom that must be coordinated. Whole-body control optimizes all joints simultaneously to achieve multiple objectives: maintain balance (keep center of mass over support), reach targets with hands, avoid self-collision (elbow doesn't hit torso), respect joint limits (angles and torques), and minimize energy consumption. This is formulated as an optimization problem solved in real-time at control frequency (100-1000 Hz).
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">Task Hierarchy</h3>
                  <p className="text-gray-200 mb-3">
                    Multiple tasks with priorities: Priority 1 (critical): Balance, avoid collisions. Priority 2 (important): Reach targets, track trajectories. Priority 3 (optional): Minimize energy, stay centered in joint range. Higher priority tasks are satisfied first; lower priority tasks use remaining degrees of freedom.
                  </p>
                </div>

                <div className="bg-black/60 border border-orange-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-orange-300 mb-2">Quadratic Programming (QP)</h4>
                  <p className="text-gray-300">
                    Whole-body control often formulated as QP optimization. Minimize a cost function (energy, tracking error) subject to equality constraints (task objectives) and inequality constraints (joint limits, collision avoidance). Efficient QP solvers enable real-time solution.
                  </p>
                </div>
              </div>

              <div className="bg-pink-900/30 border border-pink-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-pink-300 mb-3">Learning Checkpoint</h3>
                <ul className="text-gray-200 space-y-2">
                  <li>✓ Understand forward kinematics and DH parameters</li>
                  <li>✓ Know different IK methods (analytical, numerical, learned)</li>
                  <li>✓ Can use Jacobian for velocity control</li>
                  <li>✓ Understand robot dynamics equations</li>
                  <li>✓ Familiar with whole-body control concepts</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-between mt-12 pt-8 border-t border-purple-500/30">
              <Link href="/chapters/week-10" className="text-purple-400 hover:text-purple-300">← Week 10</Link>
              <Link href="/chapters/week-12" className="text-purple-400 hover:text-purple-300">Next: Week 12 →</Link>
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