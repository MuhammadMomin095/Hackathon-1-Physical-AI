// app/chapters/week-12/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Week12Chapter() {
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
        body: JSON.stringify({ question: input, selected_text: selectedText, chapter_id: 'week-12' })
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
            <h1 className="text-4xl font-bold text-white mb-6">Week 12: Bipedal Locomotion and Manipulation</h1>
            
            <div className="prose prose-invert max-w-none">
              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">The Challenge of Bipedal Locomotion</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Walking on two legs is inherently unstable. Unlike quadrupeds that always have three or four feet on the ground forming a stable base, bipeds constantly shift between single-leg support (very unstable) and brief double-leg support. Humans make this look easy through millions of years of evolution and learning from infancy. For robots, bipedal walking remains one of the most challenging control problems in robotics.
              </p>

              <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-purple-300 mb-3">Why Bipedal Walking is Hard</h3>
                <ul className="text-gray-200 space-y-2">
                  <li>• Constant risk of falling due to high center of mass</li>
                  <li>• Complex dynamics with many coupled degrees of freedom</li>
                  <li>• Must coordinate 20+ joints in real-time</li>
                  <li>• Sensitive to ground contact and friction variations</li>
                  <li>• Requires fast reactions to disturbances</li>
                  <li>• Energy efficiency is difficult to achieve</li>
                </ul>
              </div>

              <p className="text-gray-200 leading-relaxed mb-6">
                Key challenges include computing feasible foot placements that maintain stability, generating stable walking patterns that don't fall over, maintaining balance during the gait cycle especially during single-leg support, and adapting to terrain variations and external disturbances like pushes.
              </p>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Zero Moment Point (ZMP)</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                The Zero Moment Point is a fundamental concept for stable bipedal walking. ZMP is the point on the ground where the total moment of forces acting on the robot equals zero. For stable walking, the ZMP must stay within the support polygon—the convex hull of all ground contact points. If ZMP moves outside this polygon, the robot will tip over.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 border border-purple-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">Support Polygon</h3>
                  <p className="text-gray-200 mb-3">
                    During double support (both feet on ground), the support polygon is large—roughly rectangular between the feet. During single support (one foot), the support polygon shrinks to just the foot area—much smaller and less stable. Walking requires carefully transitioning between these states.
                  </p>
                  <p className="text-sm text-gray-400">Typical foot dimensions: 20cm x 10cm support area during single support</p>
                </div>

                <div className="bg-black/60 border border-blue-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-blue-300 mb-2">ZMP-Based Control</h4>
                  <p className="text-gray-300 mb-3">
                    Traditional walking controllers pre-plan trajectories that guarantee ZMP stays within the support polygon. This ensures static stability—the robot won't fall even if it freezes mid-motion. Conservative but reliable approach used in many industrial humanoid robots.
                  </p>
                  <p className="text-sm text-gray-400">Honda ASIMO and Boston Dynamics Atlas (early versions) used ZMP control</p>
                </div>

                <div className="bg-black/60 border border-blue-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-blue-300 mb-2">Beyond ZMP: Dynamic Walking</h4>
                  <p className="text-gray-300 mb-3">
                    Modern humanoids use dynamic walking where ZMP can temporarily leave the support polygon. The robot is falling forward but catches itself with the next step. This allows faster, more natural walking but requires precise timing and balance control. Humans walk this way naturally.
                  </p>
                  <p className="text-sm text-gray-400">Enables running, jumping, and more agile behaviors</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Gait Generation</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                A gait is a pattern of foot contacts during locomotion. Gait generation algorithms compute when and where to place feet, how to move the body, and what trajectories joints should follow. The goal is smooth, stable, energy-efficient motion.
              </p>

              <div className="grid md:grid-cols-2 gap-4 my-8">
                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Walking Gait</h4>
                  <p className="text-gray-300 text-sm mb-3">
                    Walking alternates between single support (one foot on ground) and double support (both feet). Foot never fully leaves ground until other foot is firmly planted. Stable but slow. Most humanoid robots walk at 0.5-2 km/h.
                  </p>
                  <p className="text-xs text-gray-400">Gait cycle: heel strike → flat foot → push off → swing → repeat</p>
                </div>

                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Running Gait</h4>
                  <p className="text-gray-300 text-sm mb-3">
                    Running includes flight phase where both feet are off the ground. Much faster but requires precise landing control. More dynamic and harder to stabilize. Few humanoid robots can run reliably.
                  </p>
                  <p className="text-xs text-gray-400">Atlas robot can run at ~5 km/h over rough terrain</p>
                </div>

                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Footstep Planning</h4>
                  <p className="text-gray-300 text-sm mb-3">
                    Given desired direction and speed, compute sequence of foot placements. Must avoid obstacles, stay within kinematic limits, and maintain balance. Often formulated as optimization problem or search over discrete footstep choices.
                  </p>
                  <p className="text-xs text-gray-400">Typical step length: 30-50cm, step duration: 0.5-1.0 seconds</p>
                </div>

                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Swing Leg Trajectory</h4>
                  <p className="text-gray-300 text-sm mb-3">
                    While one foot is planted (stance leg), the other leg swings forward (swing leg). Trajectory must clear ground, avoid self-collision, and land smoothly. Typically uses polynomial or spline interpolation.
                  </p>
                  <p className="text-xs text-gray-400">Peak foot height during swing: 5-15cm above ground</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Balance Control</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Even with good gait planning, maintaining balance requires continuous feedback control. Sensors provide current state (IMU for body orientation, joint encoders for position, force sensors at feet). Controllers compute corrective actions to prevent falling.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">Ankle Strategy</h3>
                  <p className="text-gray-200 mb-3">
                    For small disturbances, adjust ankle torque to shift center of pressure within the foot. Fast and uses minimal motion. Works when support foot is firmly planted and disturbance is small.
                  </p>
                  <p className="text-sm text-gray-400">Handles pushes up to ~5% body weight</p>
                </div>

                <div className="bg-gradient-to-r from-pink-900/50 to-blue-900/50 border border-pink-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-pink-300 mb-3">Hip Strategy</h3>
                  <p className="text-gray-200 mb-3">
                    For medium disturbances, rotate hips to shift center of mass. Moves more of the body but maintains foot position. Faster reaction than stepping. Used when ankle strategy is insufficient.
                  </p>
                  <p className="text-sm text-gray-400">Can handle ~10-15% body weight disturbances</p>
                </div>

                <div className="bg-gradient-to-r from-blue-900/50 to-green-900/50 border border-blue-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-blue-300 mb-3">Step Strategy</h3>
                  <p className="text-gray-200 mb-3">
                    For large disturbances, take a step to create new support base under shifted center of mass. Slowest reaction but handles largest disturbances. Requires replanning footsteps on the fly.
                  </p>
                  <p className="text-sm text-gray-400">Can recover from pushes 20% body weight</p>
                </div>

                <div className="bg-gradient-to-r from-green-900/50 to-orange-900/50 border border-green-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-green-300 mb-3">Arm Swing</h3>
                  <p className="text-gray-200 mb-3">
                    Arms provide additional balance through angular momentum. Swinging arms opposite to legs creates counter-rotation. Humans naturally do this. Adds ~10% to balance recovery capability.
                  </p>
                  <p className="text-sm text-gray-400">Why humans swing arms when walking—it's for balance!</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Manipulation and Grasping</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Humanoid hands enable interaction with human environments. Grasping and manipulation require force control (precise grip force without crushing), grasp planning (choosing finger contact points), in-hand manipulation (adjusting grip while holding), and bimanual coordination (using both hands together for complex tasks).
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-black/60 border border-orange-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-orange-300 mb-2">Power Grasp</h4>
                  <p className="text-gray-300 mb-3">
                    Wrap fingers around object with palm contact. High force capability for heavy objects. Less dexterous but very stable. Example: holding hammer, carrying box.
                  </p>
                  <p className="text-sm text-gray-400">Can apply 50-200N grip force depending on hand design</p>
                </div>

                <div className="bg-black/60 border border-orange-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-orange-300 mb-2">Precision Grasp</h4>
                  <p className="text-gray-300 mb-3">
                    Use fingertips with no palm contact. High dexterity for manipulation. Lower force but better control. Example: pinch grasp for small objects, tripod grasp for pens.
                  </p>
                  <p className="text-sm text-gray-400">Fingertip forces: 5-20N, sufficient for most manipulation tasks</p>
                </div>

                <div className="bg-black/60 border border-orange-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-orange-300 mb-2">Force Control</h4>
                  <p className="text-gray-300 mb-3">
                    Regulate grip force to match object properties. Too little force and object slips. Too much and fragile objects break. Requires force/torque sensors in fingers and feedback control loops running at 100+ Hz.
                  </p>
                  <p className="text-sm text-gray-400">Challenge: slip detection and force adaptation</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Impedance Control</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                For safe interaction with environment and humans, robots need compliant behavior. Impedance control makes the robot behave like a spring-damper system. By adjusting virtual stiffness and damping, you can make the robot rigid (for precise positioning) or compliant (for safe interaction). Essential for collaborative tasks, assembly, and handling delicate objects.
              </p>

              <div className="bg-blue-900/30 border border-blue-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-blue-300 mb-3">Impedance Control Equation</h3>
                <p className="text-gray-200 mb-3">
                  Force = Stiffness × Position_Error + Damping × Velocity_Error + Mass × Acceleration
                </p>
                <p className="text-gray-200">
                  High stiffness: Rigid, precise positioning. Low stiffness: Compliant, safe interaction. Damping prevents oscillations. Can vary stiffness in different directions (anisotropic impedance).
                </p>
              </div>

              <div className="bg-pink-900/30 border border-pink-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-pink-300 mb-3">Learning Checkpoint</h3>
                <ul className="text-gray-200 space-y-2">
                  <li>✓ Understand why bipedal walking is challenging</li>
                  <li>✓ Know ZMP concept and its role in balance</li>
                  <li>✓ Familiar with different gaits (walk, run, jump)</li>
                  <li>✓ Understand balance control strategies</li>
                  <li>✓ Know grasp types and force control</li>
                  <li>✓ Understand impedance control for compliance</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-between mt-12 pt-8 border-t border-purple-500/30">
              <Link href="/chapters/week-11" className="text-purple-400 hover:text-purple-300">← Week 11</Link>
              <Link href="/chapters/week-13" className="text-purple-400 hover:text-purple-300">Next: Week 13 →</Link>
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