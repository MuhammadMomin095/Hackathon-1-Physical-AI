// app/chapters/week-13/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Week13Chapter() {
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
        body: JSON.stringify({ question: input, selected_text: selectedText, chapter_id: 'week-13' })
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
            <h1 className="text-4xl font-bold text-white mb-6">Week 13: Conversational Robotics</h1>
            
            <div className="prose prose-invert max-w-none">
              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">The Vision-Language-Action (VLA) Paradigm</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Modern robots are moving beyond scripted behaviors to natural language interaction. The Vision-Language-Action paradigm combines three modalities: Vision (cameras for visual perception), Language (LLMs for understanding and reasoning), and Actions (motor commands for physical execution). This enables robots to understand verbal commands, perceive their environment, reason about tasks, and execute appropriate actions—all in a unified framework.
              </p>

              <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-purple-300 mb-3">Why VLA Matters</h3>
                <p className="text-gray-200 mb-3">
                  Traditional robots require programming for every task. VLA robots can understand natural instructions like "bring me the red cup from the kitchen" and figure out the necessary steps. This dramatically reduces programming burden and makes robots accessible to non-experts.
                </p>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Speech Recognition with OpenAI Whisper</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                OpenAI Whisper is a robust speech recognition model that converts audio to text. It's trained on 680,000 hours of multilingual data, achieving near-human accuracy even in noisy environments. Whisper supports 99 languages, handles various accents naturally, is robust to background noise, and can detect and ignore non-speech sounds.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 border border-purple-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">Integration Pipeline</h3>
                  <ol className="text-gray-200 space-y-2 ml-4">
                    <li>1. <strong>Audio Capture:</strong> Microphone captures user speech at 16kHz sample rate</li>
                    <li>2. <strong>Voice Activity Detection:</strong> Detect when speech starts and ends to avoid processing silence</li>
                    <li>3. <strong>Preprocessing:</strong> Chunk audio into segments (typically 30 seconds max for Whisper)</li>
                    <li>4. <strong>Transcription:</strong> Send audio to Whisper API or run locally on GPU</li>
                    <li>5. <strong>Post-processing:</strong> Clean up transcription, handle punctuation and capitalization</li>
                  </ol>
                </div>

                <div className="bg-black/60 border border-blue-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-blue-300 mb-2">Real-Time Considerations</h4>
                  <p className="text-gray-300 mb-3">
                    For responsive interaction, minimize latency. Process audio in streaming mode—transcribe chunks as they arrive rather than waiting for complete utterance. Use smaller Whisper models (base or small) for faster inference at slight accuracy cost. Run on edge device (Jetson) to avoid network delays.
                  </p>
                  <p className="text-sm text-gray-400">Typical latency: 200-500ms for base model on Jetson Orin</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Intent Understanding with Large Language Models</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Once speech is transcribed to text, LLMs like GPT-4 interpret the command and generate action plans. The LLM understands context, breaks down complex tasks into steps, handles ambiguity and clarification, and adapts to unexpected situations. This replaces brittle rule-based natural language processing with flexible, contextual understanding.
              </p>

              <div className="grid md:grid-cols-2 gap-4 my-8">
                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Command Parsing</h4>
                  <p className="text-gray-300 text-sm mb-3">
                    Given command "bring me the red cup from the kitchen", LLM extracts: Action (bring), Object (red cup), Location (kitchen), Recipient (me/user). This structured representation can be converted to robot actions.
                  </p>
                  <p className="text-xs text-gray-400">LLM handles variations: "fetch the red mug" or "get me that cup"</p>
                </div>

                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Task Decomposition</h4>
                  <p className="text-gray-300 text-sm mb-3">
                    Complex commands broken into steps: 1. Navigate to kitchen, 2. Find red cup, 3. Approach cup, 4. Grasp cup, 5. Navigate back to user, 6. Hand over cup. Each step maps to robot capabilities.
                  </p>
                  <p className="text-xs text-gray-400">LLM can insert missing steps user didn't explicitly mention</p>
                </div>

                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Context Management</h4>
                  <p className="text-gray-300 text-sm mb-3">
                    Maintains conversation history. "Bring it here" after previous command references the previously mentioned object. Pronouns are resolved. Questions can refer to ongoing tasks.
                  </p>
                  <p className="text-xs text-gray-400">Context window: 8k-128k tokens depending on model</p>
                </div>

                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Error Handling</h4>
                  <p className="text-gray-300 text-sm mb-3">
                    When task fails (object not found), LLM can suggest alternatives, ask clarification questions, or explain why task cannot be completed. Much more natural than error codes.
                  </p>
                  <p className="text-xs text-gray-400">"I couldn't find a red cup. Should I get the blue one instead?"</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Bridging Language and Actions</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Connecting LLM output to robot actions requires careful design. The key is defining an action vocabulary—the set of primitives the robot can execute—then prompting the LLM to output actions in a parseable format (typically JSON).
              </p>

              <div className="bg-blue-900/30 border border-blue-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-blue-300 mb-3">Action Vocabulary Example</h3>
                <div className="text-gray-200 space-y-3">
                  <p><strong>Navigation:</strong> navigate_to(location), approach(object), move_base(x, y, theta)</p>
                  <p><strong>Manipulation:</strong> grasp(object), release(), pick_up(object), place_on(surface)</p>
                  <p><strong>Perception:</strong> find_object(description), detect_person(), scan_environment()</p>
                  <p><strong>Communication:</strong> speak(text), ask_clarification(question), confirm_action()</p>
                </div>
              </div>

              <div className="space-y-4 mb-8">
                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Prompt Engineering</h4>
                  <p className="text-gray-300 mb-3">
                    System prompt defines robot capabilities and output format. Example: "You are a humanoid robot assistant. Available actions: navigate_to, grasp, release, speak. Output only valid JSON action sequences. Consider safety and object properties."
                  </p>
                  <p className="text-sm text-gray-400">Good prompts dramatically improve success rate</p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Action Execution</h4>
                  <p className="text-gray-300 mb-3">
                    Parse LLM JSON output, validate actions are feasible, execute via ROS 2 action servers, monitor execution status, handle failures and retry, and provide feedback to LLM. This closes the perception-action loop.
                  </p>
                  <p className="text-sm text-gray-400">Each action has success/failure conditions and expected duration</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Multi-Modal Interaction</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Beyond voice, robots can use multiple interaction channels simultaneously. Gestures (pointing to objects, waving for attention), facial expressions (for social robots showing emotion), visual indicators (LED status lights, screen displays), and haptic feedback (vibration for confirmation) all enhance communication. Vision-language models like GPT-4V can answer questions about what the robot sees.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-gradient-to-r from-orange-900/50 to-pink-900/50 border border-orange-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-orange-300 mb-3">Vision-Language Models</h3>
                  <p className="text-gray-200 mb-3">
                    GPT-4 with Vision (GPT-4V) can analyze camera images. User: "What do you see?" Robot captures image, sends to GPT-4V, receives description: "I see a wooden table with three objects: a red cup, a blue book, and a laptop." This grounds language understanding in visual perception.
                  </p>
                  <p className="text-sm text-gray-400">Enables visual question answering and scene understanding</p>
                </div>

                <div className="bg-black/60 border border-pink-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-pink-300 mb-2">Gesture Recognition</h4>
                  <p className="text-gray-300">
                    Computer vision detects human gestures. Pointing indicates objects of interest. Hand waves signal attention requests. Thumbs up confirms actions. Combined with speech for richer interaction: "Bring me that [points]" where pointing disambiguates "that".
                  </p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Practical Considerations</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Deploying conversational robots requires careful attention to several practical issues that can make or break real-world performance.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-black/60 border border-red-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-red-300 mb-2">Latency Management</h4>
                  <p className="text-gray-300 mb-3">
                    LLM inference can take 1-5 seconds, which feels slow in conversation. Strategies: Use faster models for simple tasks (GPT-3.5), cache common responses, provide immediate acknowledgment ("I heard you, let me think..."), show thinking indicators, run models on edge when possible.
                  </p>
                  <p className="text-sm text-gray-400">Target: 500ms for acknowledgment, 2s for action plan</p>
                </div>

                <div className="bg-black/60 border border-red-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-red-300 mb-2">Safety Validation</h4>
                  <p className="text-gray-300 mb-3">
                    LLMs can hallucinate or generate unsafe actions. Always validate generated plans before execution: Check if objects exist, verify locations are reachable, ensure actions respect safety constraints, implement emergency stop, and test extensively with diverse commands.
                  </p>
                  <p className="text-sm text-gray-400">Never trust LLM output blindly—validate everything</p>
                </div>

                <div className="bg-black/60 border border-red-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-red-300 mb-2">Privacy Concerns</h4>
                  <p className="text-gray-300 mb-3">
                    Speech and vision data may contain sensitive information. Use on-device processing when possible (Whisper can run locally), implement data retention policies, get user consent for cloud processing, and avoid storing personal information unnecessarily.
                  </p>
                  <p className="text-sm text-gray-400">GDPR and privacy regulations apply to robot data collection</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">The Capstone Project: Autonomous Humanoid</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Your final project brings together everything learned in this course. A simulated humanoid robot in Isaac Sim receives a voice command via Whisper ("Clean the table"), processes the command with GPT-4 to generate a plan (navigate to table, identify objects, grasp each object, place in designated bin), perceives the environment using Isaac ROS (cuVSLAM for localization, DetectNet for object detection), navigates using Nav2 (path planning with obstacle avoidance), and manipulates using learned grasping policies (trained with RL in simulation).
              </p>

              <div className="bg-gradient-to-r from-purple-900/30 to-pink-900/30 border border-purple-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-purple-300 mb-3">System Integration</h3>
                <p className="text-gray-200 mb-3">This capstone demonstrates the complete Physical AI pipeline:</p>
                <ul className="text-gray-200 space-y-2 ml-4">
                  <li>• Voice interface with Whisper speech recognition</li>
                  <li>• High-level planning with GPT-4 language model</li>
                  <li>• Visual perception with Isaac ROS acceleration</li>
                  <li>• Navigation with ROS 2 Nav2 stack</li>
                  <li>• Manipulation with learned policies from RL</li>
                  <li>• Whole-body control for coordinated motion</li>
                  <li>• Real-time execution on simulated humanoid</li>
                </ul>
              </div>

              <div className="bg-pink-900/30 border border-pink-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-pink-300 mb-3">Course Complete! 🎉</h3>
                <p className="text-gray-200 mb-3">You've learned:</p>
                <ul className="text-gray-200 space-y-2">
                  <li>✓ Physical AI fundamentals and embodied intelligence</li>
                  <li>✓ ROS 2 for robot control and communication</li>
                  <li>✓ Simulation with Gazebo and Isaac Sim</li>
                  <li>✓ GPU-accelerated perception with Isaac ROS</li>
                  <li>✓ Reinforcement learning for robot behaviors</li>
                  <li>✓ Humanoid kinematics, dynamics, and locomotion</li>
                  <li>✓ Conversational AI for natural robot interaction</li>
                </ul>
                <p className="text-gray-200 mt-4">
                  You're now equipped to build the next generation of intelligent, physical AI systems!
                </p>
              </div>
            </div>

            <div className="flex justify-between mt-12 pt-8 border-t border-purple-500/30">
              <Link href="/chapters/week-12" className="text-purple-400 hover:text-purple-300">← Week 12</Link>
              <Link href="/" className="text-purple-400 hover:text-purple-300">Back to Home →</Link>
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