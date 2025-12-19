// app/chapters/week-4/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';

export default function Week4Chapter() {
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
        body: JSON.stringify({ question: input, selected_text: selectedText, chapter_id: 'week-4' })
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
            <h1 className="text-4xl font-bold text-white mb-6">Week 4: Building ROS 2 Packages with Python</h1>
            
            <div className="prose prose-invert max-w-none">
              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Creating Your First ROS 2 Package</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                ROS 2 packages are the organizational unit for ROS code. Each package contains nodes, launch files, configuration, documentation, and tests. Packages enable code reuse and modular development. You can share packages with others or use community packages in your projects.
              </p>

              <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-purple-300 mb-3">Package Creation Command</h3>
                <code className="text-gray-200 block bg-black/40 p-3 rounded">
                  ros2 pkg create --build-type ament_python my_robot_package
                </code>
                <p className="text-gray-400 text-sm mt-3">This creates a Python package with all necessary boilerplate files.</p>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Package Structure Explained</h2>
              <p className="text-gray-200 leading-relaxed mb-6">A typical Python ROS 2 package contains several important files:</p>

              <div className="space-y-4 mb-8">
                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">package.xml</h4>
                  <p className="text-gray-300 mb-2">Package metadata including name, version, description, maintainer, and license. Most importantly, it lists dependencies on other packages. ROS 2 uses this file to understand what your package needs.</p>
                  <code className="text-sm text-gray-400 block mt-2">
                    &lt;depend&gt;rclpy&lt;/depend&gt;<br/>
                    &lt;depend&gt;std_msgs&lt;/depend&gt;
                  </code>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">setup.py</h4>
                  <p className="text-gray-300">Python package installation configuration. This is where you declare entry points for your nodes so they can be run with ros2 run. It also specifies where data files like launch files and config files should be installed.</p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">setup.cfg</h4>
                  <p className="text-gray-300">Tells setuptools where to install your package. Usually points to the ROS 2 workspace install directory.</p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">resource/ directory</h4>
                  <p className="text-gray-300">Contains a marker file that helps ROS 2 tools discover your package. This is automatically created.</p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">packagename/ directory</h4>
                  <p className="text-gray-300">Your Python source code goes here. This is where you write your node classes and other Python modules.</p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">test/ directory</h4>
                  <p className="text-gray-300">Unit tests and integration tests for your package. ROS 2 encourages test-driven development.</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Writing a Simple Publisher</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Publishers send messages on topics. A minimal publisher consists of several key components that work together to publish data periodically.
              </p>

              <div className="bg-gradient-to-r from-purple-900/50 to-pink-900/50 border border-purple-500/30 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-purple-300 mb-3">Publisher Example Structure</h3>
                <p className="text-gray-200 mb-3">Key steps in creating a publisher:</p>
                <ol className="text-gray-300 space-y-2 ml-4">
                  <li>1. Import rclpy and message types (std_msgs, geometry_msgs, etc.)</li>
                  <li>2. Create a node class that inherits from rclpy.node.Node</li>
                  <li>3. In __init__, create a publisher with create_publisher()</li>
                  <li>4. Create a timer with create_timer() to publish periodically</li>
                  <li>5. Implement the timer callback to create and publish messages</li>
                  <li>6. In main(), initialize rclpy and spin the node</li>
                </ol>
              </div>

              <div className="bg-black/60 border border-blue-500/30 rounded-lg p-5 my-6">
                <h4 className="text-lg font-semibold text-blue-300 mb-3">Example: Publishing Robot Velocity</h4>
                <p className="text-gray-300 mb-3">A node that publishes velocity commands might create a publisher on /cmd_vel topic with Twist messages, set up a timer to publish at 10Hz, generate velocity values in the callback, and publish them to control the robot.</p>
                <p className="text-sm text-gray-400">The publisher doesn't block—it sends the message and immediately returns, allowing your program to continue.</p>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Writing a Simple Subscriber</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Subscribers receive messages from topics. When a message arrives, a callback function is automatically invoked to process it.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Subscriber Components</h4>
                  <p className="text-gray-300">Import rclpy and message types, create a node class, in __init__ create a subscription with create_subscription(), implement the subscription callback to process received messages, and finally spin the node in main() to keep it running and processing callbacks.</p>
                </div>

                <div className="bg-black/60 border border-green-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-green-300 mb-2">Callback Execution</h4>
                  <p className="text-gray-300">The callback runs in the same thread as the node spinner by default. Keep callbacks fast—if processing takes too long, message reception will be delayed. For heavy processing, use executor threading or offload to separate threads.</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Launch Files</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Launch files start multiple nodes and configure them with parameters. Instead of running each node manually in separate terminals, launch files automate the entire system startup.
              </p>

              <p className="text-gray-200 leading-relaxed mb-6">
                ROS 2 supports three launch file formats: Python (most flexible, allows conditional logic), XML (declarative, easier for simple cases), and YAML (human-readable, limited functionality). Python launch files are recommended for complex systems.
              </p>

              <div className="bg-purple-900/30 border border-purple-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-purple-300 mb-3">Python Launch File Capabilities</h3>
                <p className="text-gray-200 mb-3">Python launch files can:</p>
                <ul className="text-gray-300 space-y-2 ml-4">
                  <li>• Start multiple nodes with different parameters</li>
                  <li>• Include other launch files</li>
                  <li>• Use conditional logic (if robot_type == 'humanoid'...)</li>
                  <li>• Remap topic names</li>
                  <li>• Set environment variables</li>
                  <li>• Execute arbitrary Python code</li>
                </ul>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Parameters</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                Parameters configure nodes at runtime without recompilation. This is essential for tuning robot behavior. Parameters have types (int, float, string, bool, array) and can be declared with default values, value ranges, and descriptions.
              </p>

              <div className="space-y-4 mb-8">
                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Declaring Parameters</h4>
                  <p className="text-gray-300">Nodes declare parameters in their constructor. You can provide default values, acceptable ranges, and whether the parameter is read-only. Parameters can be set via command line, launch files, or YAML configuration files.</p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Dynamic Reconfiguration</h4>
                  <p className="text-gray-300">Parameters can be changed while the node is running using ros2 param set. Nodes can register callbacks that execute when parameters change, allowing real-time tuning without restart.</p>
                </div>

                <div className="bg-black/60 border border-purple-500/30 rounded-lg p-5">
                  <h4 className="text-lg font-semibold text-purple-300 mb-2">Parameter Files</h4>
                  <p className="text-gray-300">YAML files can store multiple parameters for multiple nodes. This is convenient for managing configuration across complex systems. Launch files can load parameter files automatically.</p>
                </div>
              </div>

              <h2 className="text-2xl font-bold text-purple-300 mt-8 mb-4">Logging</h2>
              <p className="text-gray-200 leading-relaxed mb-6">
                ROS 2 provides a comprehensive logging system with five severity levels: DEBUG (detailed diagnostic info), INFO (general informational messages), WARN (warnings about potential issues), ERROR (errors that don't stop the node), and FATAL (critical errors requiring shutdown).
              </p>

              <p className="text-gray-200 leading-relaxed mb-6">
                Logs can be viewed in the console or saved to files. The logger respects severity thresholds—set the level to WARN and only WARN, ERROR, and FATAL messages appear. Proper logging is essential for debugging complex robot systems where you can't attach a debugger to every node.
              </p>

              <div className="bg-blue-900/30 border border-blue-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-blue-300 mb-3">Best Practices for Logging</h3>
                <ul className="text-gray-300 space-y-2">
                  <li>• Use DEBUG for values you'd normally print during development</li>
                  <li>• Use INFO for significant events (node started, goal reached)</li>
                  <li>• Use WARN for recoverable issues (sensor timeout, retry)</li>
                  <li>• Use ERROR for failures (can't connect to hardware)</li>
                  <li>• Use FATAL for unrecoverable errors (critical resource unavailable)</li>
                  <li>• Include context in log messages (which sensor, what value)</li>
                </ul>
              </div>

              <div className="bg-pink-900/30 border border-pink-500/50 rounded-lg p-6 my-8">
                <h3 className="text-xl font-semibold text-pink-300 mb-3">Learning Checkpoint</h3>
                <ul className="text-gray-200 space-y-2">
                  <li>✓ Understand the structure of a ROS 2 Python package</li>
                  <li>✓ Can create publishers and subscribers</li>
                  <li>✓ Know how to write launch files</li>
                  <li>✓ Can declare and use parameters</li>
                  <li>✓ Use appropriate logging levels</li>
                </ul>
              </div>
            </div>

            <div className="flex justify-between mt-12 pt-8 border-t border-purple-500/30">
              <Link href="/chapters/week-3" className="text-purple-400 hover:text-purple-300">← Week 3</Link>
              <Link href="/chapters/week-5" className="text-purple-400 hover:text-purple-300">Next: Week 5 →</Link>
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