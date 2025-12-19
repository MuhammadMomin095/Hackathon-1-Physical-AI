// app/chapters/week-3/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Week3Chapter() {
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
        body: JSON.stringify({
          question: input,
          selected_text: selectedText,
          chapter_id: 'week-3'
        })
      });

      const data = await response.json();
      setMessages(prev => [...prev, { role: 'assistant', content: data.answer }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, there was an error processing your request.' }]);
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-purple-900">
      <header className="border-b border-purple-500/20 backdrop-blur-sm bg-black/30 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-purple-400 hover:text-purple-300">← Back to Home</Link>
          <button 
            onClick={() => setShowChatbot(!showChatbot)}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-blue-700"
          >
            {showChatbot ? 'Hide' : 'Show'} AI Assistant
          </button>
        </div>
      </header>

      <div className="container mx-auto px-6 py-12 flex gap-8">
        <div className="flex-1">
          <article className="bg-black/40 backdrop-blur-sm border border-purple-500/30 rounded-xl p-8" onMouseUp={handleTextSelection}>
            <h1 className="text-4xl font-bold text-white mb-6">Week 3: ROS 2 Architecture and Core Concepts</h1>
            
            <div className="prose prose-invert max-w-none">
              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Introduction to ROS 2</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                The Robot Operating System 2 (ROS 2) is the successor to ROS 1, designed specifically for production robotics with improved reliability, security, and real-time capabilities. While ROS 1 was revolutionary for research environments, ROS 2 addresses the critical needs of commercial and industrial applications where safety, determinism, and robustness are paramount.
              </p>

              <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-purple-300 mb-3">Key Insight</h3>
                <p className="text-gray-200">ROS 2 is not just an upgrade—it's a complete redesign built on industry standards like DDS, making it suitable for safety-critical applications in autonomous vehicles, industrial robots, and humanoid systems.</p>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Why ROS 2? Key Improvements Over ROS 1</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                ROS 2 addresses several critical limitations that prevented ROS 1 from being used in production systems:
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">No Single Point of Failure</h4>
                  <p className="text-gray-300">ROS 1 relied on roscore, a central master node. If roscore crashed, the entire robot system failed. ROS 2 uses DDS (Data Distribution Service), which is fully distributed with no central coordinator. Each node discovers others automatically through multicast discovery.</p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Real-Time Support</h4>
                  <p className="text-gray-300">ROS 2 supports real-time operating systems (RTOS) and provides deterministic communication patterns. This is crucial for safety-critical applications like humanoid balance control where millisecond delays can cause falls. Real-time executors and quality of service policies enable predictable timing.</p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Built-in Security</h4>
                  <p className="text-gray-300">Industrial robots cannot operate on unsecured networks. ROS 2 includes DDS security plugins providing encrypted communication, authentication of nodes, and access control. This prevents unauthorized nodes from sending commands or eavesdropping on sensor data.</p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Multi-Platform Support</h4>
                  <p className="text-gray-300">ROS 2 runs natively on Linux, Windows, and macOS. It also supports embedded systems and microcontrollers through micro-ROS. This enables deployment on diverse hardware from laptops to Jetson boards to STM32 microcontrollers.</p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Production Quality</h4>
                  <p className="text-gray-300">ROS 2 includes comprehensive testing frameworks, continuous integration, and long-term support (LTS) releases. Major distributions like Humble Hawksbill receive 5 years of support, essential for commercial products with multi-year lifecycles.</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">ROS 2 Architecture Layers</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                ROS 2 is built on several architectural layers, each providing specific functionality:
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">DDS Layer (Foundation)</h3>
                  <p className="text-gray-200 mb-3">Data Distribution Service is an Object Management Group (OMG) standard for real-time, peer-to-peer, publish-subscribe communication. DDS handles node discovery (finding other nodes automatically), message serialization (converting data to bytes), quality of service policies (reliability, durability, deadline), and efficient data distribution (multicast, shared memory).</p>
                  <p className="text-sm text-gray-400">Popular implementations: Fast-DDS, Cyclone DDS, RTI Connext</p>
                </div>

                <div className="bg-gradient-to-r from-purple-900/50 to-blue-900/50 border border-purple-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">RMW Layer (Middleware Abstraction)</h3>
                  <p className="text-gray-200 mb-3">ROS Middleware (RMW) provides an abstraction layer over different DDS implementations. This allows you to switch between DDS vendors without changing application code. You can choose based on performance, licensing, or platform support.</p>
                  <p className="text-sm text-gray-400">Switch vendors with: export RMW_IMPLEMENTATION=rmw_fastrtps_cpp</p>
                </div>

                <div className="bg-gradient-to-r from-purple-900/50 to-green-900/50 border border-purple-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">RCL Layer (Client Libraries Core)</h3>
                  <p className="text-gray-200 mb-3">ROS Client Library (rcl) provides core functionality implemented in C. This includes node lifecycle management, graph API (discovering topics, services), timer management, and parameter handling. Language-specific libraries wrap rcl functionality.</p>
                </div>

                <div className="bg-gradient-to-r from-purple-900/50 to-orange-900/50 border border-purple-500/30 rounded-lg p-6">
                  <h3 className="text-xl font-semibold text-purple-300 mb-3">RCLCPP and RCLPY</h3>
                  <p className="text-gray-200 mb-3">These are the C++ and Python client libraries that developers interact with. RCLCPP provides modern C++14/17 features, zero-copy data sharing, and composition for combining nodes in a single process. RCLPY offers Pythonic APIs, async/await support, and ease of prototyping.</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Core Concepts: Nodes</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                A node is a process that performs computation. Nodes are the fundamental building blocks of ROS systems. The key principle is that each node should perform a single, well-defined task. This modular design enables reusability and easier debugging.
              </p>

              <p className="text-gray-200 leading-relaxed mb-6">
                For example, a typical robot might have separate nodes for laser scan processing, motor control, localization (determining position), path planning, and teleoperation. If the localization node crashes, only that function stops while other nodes continue operating. This fault isolation is critical for robustness.
              </p>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Topics: Publisher-Subscriber Pattern</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Topics enable asynchronous, many-to-many communication. A publisher sends messages on a topic without knowing who (if anyone) is listening. Multiple subscribers can receive all messages on topics they subscribe to. This decoupling is powerful for modularity.
              </p>

              <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-purple-300 mb-3">Example: Camera Data Flow</h3>
                <p className="text-gray-200 mb-2">A camera node publishes images on /camera/image_raw. Multiple nodes subscribe:</p>
                <ul className="text-gray-300 space-y-1 ml-4">
                  <li>• Object detection node processes images to find objects</li>
                  <li>• Visual odometry node tracks camera motion</li>
                  <li>• Recording node saves images to disk</li>
                  <li>• Visualization node displays images in a GUI</li>
                </ul>
                <p className="text-gray-400 text-sm mt-3">The camera doesn't know or care how many subscribers exist. You can add or remove subscribers without modifying the camera node.</p>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Services: Request-Response Pattern</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Services provide synchronous, one-to-one communication. A client sends a request and blocks (waits) until receiving a response. This is appropriate for operations that must complete before continuing, such as take a picture, save the current map, get robot configuration, or trigger a calibration routine.
              </p>

              <p className="text-gray-200 leading-relaxed mb-6">
                Services guarantee that the operation finishes (or fails explicitly) before your code continues. The client knows whether the request succeeded or failed. Use services sparingly because blocking can reduce responsiveness.
              </p>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Actions: Long-Running Tasks</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Actions extend services for tasks that take significant time to complete. They provide three key features: feedback during execution (progress updates), ability to cancel mid-execution, and final result upon completion. Actions are implemented using three topics internally (goal, feedback, result).
              </p>

              <div className="bg-blue-900/30 border border-blue-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-blue-300 mb-3">Example: Navigation Action</h3>
                <p className="text-gray-200 mb-2">When commanding a robot to navigate to a goal:</p>
                <ul className="text-gray-300 space-y-1 ml-4">
                  <li>• <strong>Goal:</strong> Target position (x: 5.0, y: 3.0)</li>
                  <li>• <strong>Feedback:</strong> Current position, distance remaining (every 100ms)</li>
                  <li>• <strong>Result:</strong> Success/failure, final position, time taken</li>
                  <li>• <strong>Cancellation:</strong> Stop navigation if user presses emergency stop</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Quality of Service (QoS) Policies</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                QoS policies control how data is transmitted. They affect reliability, durability, latency, and bandwidth usage. Choosing appropriate QoS is critical for performance and correctness.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Sensor Data Profile</h4>
                  <p className="text-gray-300 mb-2"><strong>Reliability:</strong> Best effort (no retransmission)</p>
                  <p className="text-gray-300 mb-2"><strong>Durability:</strong> Volatile (don't save for late joiners)</p>
                  <p className="text-gray-300"><strong>Use case:</strong> High-frequency sensor data (IMU at 200Hz, cameras at 30fps) where occasional loss is acceptable and old data is useless</p>
                </div>

                <div className="bg-black/60 border border-blue-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-blue-300 mb-2">Default Profile</h4>
                  <p className="text-gray-300 mb-2"><strong>Reliability:</strong> Reliable (retransmit until acknowledged)</p>
                  <p className="text-gray-300 mb-2"><strong>Durability:</strong> Volatile</p>
                  <p className="text-gray-300"><strong>Use case:</strong> Most application data like robot commands, state information, and processed results</p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Parameters Profile</h4>
                  <p className="text-gray-300 mb-2"><strong>Reliability:</strong> Reliable</p>
                  <p className="text-gray-300 mb-2"><strong>Durability:</strong> Transient local (save last message for late joiners)</p>
                  <p className="text-gray-300"><strong>Use case:</strong> Configuration data that new nodes need immediately upon starting</p>
                </div>
              </div>

              <div className="bg-pink-900/30 border border-pink-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-pink-300 mb-3">Learning Checkpoint</h3>
                <p className="text-gray-200 mb-3">Before moving forward, ensure you understand:</p>
                <ul className="text-gray-200 space-y-2">
                  <li>✓ Why ROS 2 is better than ROS 1 for production systems</li>
                  <li>✓ The four architectural layers of ROS 2</li>
                  <li>✓ When to use topics vs services vs actions</li>
                  <li>✓ How QoS policies affect communication reliability</li>
                  <li>✓ The role of DDS in ROS 2 architecture</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-between mt-12 pt-8 border-t border-purple-500/30">
              <Link href="/chapters/week-1-2" className="text-purple-400 hover:text-purple-300">← Week 1-2</Link>
              <Link href="/chapters/week-4" className="text-purple-400 hover:text-purple-300">Next: Week 4 →</Link>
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
                  <p className="text-gray-400 text-sm">Select text or ask questions about this chapter...</p>
                ) : (
                  <div className="space-y-4">
                    {messages.map((msg, idx) => (
                      <div key={idx} className={`${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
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
                <input 
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Ask about this chapter..."
                  className="flex-1 bg-black/60 border border-blue-500/30 rounded-lg px-4 py-2 text-white placeholder-gray-500"
                />
                <button onClick={handleSendMessage} disabled={loading} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50">
                  Send
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}