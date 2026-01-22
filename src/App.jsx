import React, { useState } from 'react';
import { Dumbbell, Target, TrendingUp, Calendar, Award } from 'lucide-react';

const App = () => {
  const [workouts] = useState([
    { id: 1, name: 'Upper Body Strength', duration: '45 min', difficulty: 'Intermediate', calories: 320 },
    { id: 2, name: 'Cardio Blast', duration: '30 min', difficulty: 'Beginner', calories: 280 },
    { id: 3, name: 'Core & Flexibility', duration: '25 min', difficulty: 'All Levels', calories: 150 }
  ]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-orange-900/20 to-gray-900 p-6">
      <div className="max-w-7xl mx-auto">
        <header className="mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-orange-500/50">
              <Dumbbell className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-white">Accessible Fitness</h1>
              <p className="text-orange-400 text-sm">Personalized Workouts for Every Body</p>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {[
            { icon: Target, label: 'Weekly Goal', value: '5/7', color: 'orange' },
            { icon: TrendingUp, label: 'Calories Burned', value: '1,240', color: 'red' },
            { icon: Calendar, label: 'Streak', value: '12 days', color: 'yellow' },
            { icon: Award, label: 'Level', value: 'Intermediate', color: 'purple' }
          ].map((stat, i) => (
            <div key={i} className={`bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-xl rounded-2xl p-6 border border-${stat.color}-500/30`}>
              <div className="flex items-center gap-3 mb-3">
                <stat.icon className={`w-6 h-6 text-${stat.color}-400`} />
                <p className="text-gray-400 text-sm">{stat.label}</p>
              </div>
              <h3 className="text-2xl font-bold text-white">{stat.value}</h3>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-gray-800/80 to-gray-800/40 backdrop-blur-xl rounded-2xl p-6 border border-gray-700/50 mb-8">
          <h2 className="text-2xl font-bold text-white mb-6">Recommended Workouts</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {workouts.map(workout => (
              <div key={workout.id} className="bg-gradient-to-br from-gray-700/50 to-gray-800/50 rounded-xl p-6 border border-gray-600/50 hover:border-orange-500/50 transition-all">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-3 bg-orange-500/20 rounded-xl">
                    <Dumbbell className="w-6 h-6 text-orange-400" />
                  </div>
                  <div>
                    <h3 className="text-white font-bold">{workout.name}</h3>
                    <p className="text-gray-400 text-sm">{workout.duration}</p>
                  </div>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-400 rounded-lg text-sm font-medium">
                    {workout.difficulty}
                  </span>
                  <span className="text-gray-300 text-sm">{workout.calories} cal</span>
                </div>
                <button className="w-full py-3 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-orange-500/50 transition-all">
                  Start Workout
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
