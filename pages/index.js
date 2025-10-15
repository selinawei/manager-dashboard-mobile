import { useState, useEffect } from 'react';

export default function Home() {
  const [activeTab, setActiveTab] = useState('team');
  const [selectedMember, setSelectedMember] = useState(null);

  const teamMembers = [
    { 
      id: 1, 
      name: 'Alice Chen', 
      role: 'Senior Engineer',
      avatar: '👩‍💻',
      performance: 4.5,
      alignment: 0.92,
      skills: ['Python', 'Django', 'PostgreSQL'],
      status: 'Available',
      projects: ['API Redesign', 'Database Migration'],
      workload: 75
    },
    { 
      id: 2, 
      name: 'Bob Smith', 
      role: 'Frontend Developer',
      avatar: '👨‍💼',
      performance: 4.2,
      alignment: 0.85,
      skills: ['React', 'TypeScript', 'CSS'],
      status: 'Busy',
      projects: ['Dashboard Redesign'],
      workload: 90
    },
    { 
      id: 3, 
      name: 'Carol Martinez', 
      role: 'Data Scientist',
      avatar: '👩‍🔬',
      performance: 4.7,
      alignment: 0.88,
      skills: ['TensorFlow', 'Python', 'Statistics'],
      status: 'Available',
      projects: ['Predictive Model', 'Data Pipeline'],
      workload: 60
    },
    { 
      id: 4, 
      name: 'David Kim', 
      role: 'DevOps Engineer',
      avatar: '👨‍🔧',
      performance: 4.0,
      alignment: 0.79,
      skills: ['Docker', 'Kubernetes', 'AWS'],
      status: 'Away',
      projects: ['CI/CD Pipeline'],
      workload: 50
    },
    { 
      id: 5, 
      name: 'Emma Johnson', 
      role: 'Product Designer',
      avatar: '👩‍🎨',
      performance: 4.3,
      alignment: 0.91,
      skills: ['Figma', 'User Testing', 'Prototyping'],
      status: 'Available',
      projects: ['Mobile App Design'],
      workload: 70
    },
    { 
      id: 6, 
      name: 'Frank Lee', 
      role: 'Junior Developer',
      avatar: '👨‍💻',
      performance: 3.5,
      alignment: 0.82,
      skills: ['JavaScript', 'Node.js', 'React'],
      status: 'Learning',
      projects: ['Learning Project'],
      workload: 40
    }
  ];

  const insights = [
    { icon: '📈', title: 'High Performers', value: '3', detail: 'Carol, Alice, Emma' },
    { icon: '⚠️', title: 'At Risk', value: '1', detail: 'David - Low alignment' },
    { icon: '🎯', title: 'Avg Performance', value: '4.2', detail: 'Above target' },
    { icon: '🤝', title: 'Team Alignment', value: '86%', detail: 'Good collaboration' }
  ];

  return (
    <div className="min-h-screen pb-20">
      {/* Header */}
      <div className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-md mx-auto px-4 py-4">
          <h1 className="text-2xl font-bold text-gray-800">Manager Hub</h1>
          <p className="text-sm text-gray-600">Team Intelligence Dashboard</p>
        </div>
      </div>

      {/* Tab Navigation */}
      <div className="max-w-md mx-auto px-4 mt-4">
        <div className="bg-white rounded-2xl shadow-lg p-2 flex gap-2">
          <button
            onClick={() => setActiveTab('team')}
            className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
              activeTab === 'team' 
                ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-md' 
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            👥 Team
          </button>
          <button
            onClick={() => setActiveTab('insights')}
            className={`flex-1 py-3 rounded-xl font-semibold transition-all ${
              activeTab === 'insights' 
                ? 'bg-gradient-to-r from-purple-500 to-indigo-600 text-white shadow-md' 
                : 'text-gray-600 hover:bg-gray-100'
            }`}
          >
            💡 Insights
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-4 mt-6 pb-4">
        {activeTab === 'team' ? (
          <div className="space-y-4">
            {teamMembers.map(member => (
              <div 
                key={member.id}
                onClick={() => setSelectedMember(member)}
                className="bg-white rounded-2xl shadow-lg p-5 active:scale-95 transition-transform cursor-pointer"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="text-4xl">{member.avatar}</div>
                    <div>
                      <h3 className="font-bold text-gray-800">{member.name}</h3>
                      <p className="text-sm text-gray-600">{member.role}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    member.status === 'Available' ? 'bg-green-100 text-green-700' :
                    member.status === 'Busy' ? 'bg-red-100 text-red-700' :
                    member.status === 'Away' ? 'bg-gray-100 text-gray-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {member.status}
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 mb-3">
                  <div className="bg-purple-50 rounded-xl p-3">
                    <div className="text-xs text-purple-600 font-semibold mb-1">Performance</div>
                    <div className="text-2xl font-bold text-purple-700">{member.performance}</div>
                  </div>
                  <div className="bg-indigo-50 rounded-xl p-3">
                    <div className="text-xs text-indigo-600 font-semibold mb-1">Workload</div>
                    <div className="text-2xl font-bold text-indigo-700">{member.workload}%</div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-2">
                  {member.skills.slice(0, 3).map(skill => (
                    <span key={skill} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="text-xs text-gray-500">
                  {member.projects.length} active project{member.projects.length > 1 ? 's' : ''}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {insights.map((insight, idx) => (
              <div key={idx} className="bg-white rounded-2xl shadow-lg p-5">
                <div className="flex items-center gap-3 mb-3">
                  <div className="text-3xl">{insight.icon}</div>
                  <div>
                    <h3 className="font-bold text-gray-800">{insight.title}</h3>
                    <p className="text-sm text-gray-600">{insight.detail}</p>
                  </div>
                </div>
                <div className="text-4xl font-bold bg-gradient-to-r from-purple-500 to-indigo-600 bg-clip-text text-transparent">
                  {insight.value}
                </div>
              </div>
            ))}

            <div className="bg-white rounded-2xl shadow-lg p-5">
              <h3 className="font-bold text-gray-800 mb-4">🎯 Recommended Actions</h3>
              <div className="space-y-3">
                <div className="flex items-start gap-3 p-3 bg-yellow-50 rounded-xl">
                  <span className="text-xl">⚡</span>
                  <div>
                    <div className="font-semibold text-gray-800">Check on David</div>
                    <div className="text-sm text-gray-600">Alignment score dropped to 79%</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-green-50 rounded-xl">
                  <span className="text-xl">🌟</span>
                  <div>
                    <div className="font-semibold text-gray-800">Recognize Carol</div>
                    <div className="text-sm text-gray-600">Top performer this month</div>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-blue-50 rounded-xl">
                  <span className="text-xl">📚</span>
                  <div>
                    <div className="font-semibold text-gray-800">Mentor Frank</div>
                    <div className="text-sm text-gray-600">Low workload, ready to learn</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Member Detail Modal */}
      {selectedMember && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setSelectedMember(null)}
        >
          <div 
            className="bg-white rounded-t-3xl sm:rounded-3xl w-full sm:max-w-lg max-h-[85vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="sticky top-0 bg-white p-6 border-b flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="text-5xl">{selectedMember.avatar}</div>
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">{selectedMember.name}</h2>
                  <p className="text-gray-600">{selectedMember.role}</p>
                </div>
              </div>
              <button 
                onClick={() => setSelectedMember(null)}
                className="text-3xl text-gray-400 hover:text-gray-600"
              >
                ×
              </button>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-bold text-gray-800 mb-3">📊 Performance Metrics</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-purple-50 rounded-xl p-4">
                    <div className="text-sm text-purple-600 mb-1">Performance</div>
                    <div className="text-3xl font-bold text-purple-700">{selectedMember.performance}</div>
                  </div>
                  <div className="bg-indigo-50 rounded-xl p-4">
                    <div className="text-sm text-indigo-600 mb-1">Alignment</div>
                    <div className="text-3xl font-bold text-indigo-700">{(selectedMember.alignment * 100).toFixed(0)}%</div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-800 mb-3">🛠️ Skills</h3>
                <div className="flex flex-wrap gap-2">
                  {selectedMember.skills.map(skill => (
                    <span key={skill} className="px-4 py-2 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-full text-sm font-medium">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-800 mb-3">📋 Current Projects</h3>
                <div className="space-y-2">
                  {selectedMember.projects.map(project => (
                    <div key={project} className="p-3 bg-gray-50 rounded-xl">
                      <div className="font-semibold text-gray-800">{project}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-bold text-gray-800 mb-3">💼 Workload</h3>
                <div className="bg-gray-200 rounded-full h-4 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-purple-500 to-indigo-600 h-full rounded-full transition-all"
                    style={{ width: `${selectedMember.workload}%` }}
                  ></div>
                </div>
                <div className="text-right text-sm text-gray-600 mt-1">{selectedMember.workload}% capacity</div>
              </div>

              <button 
                className="w-full py-4 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-2xl font-bold text-lg shadow-lg active:scale-95 transition-transform"
                onClick={() => setSelectedMember(null)}
              >
                Assign Task
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
