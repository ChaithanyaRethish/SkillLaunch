import React, { useState, useMemo } from "react";

const mockData = {
  "Coding Questions": [
    { title: "Two Sum", topic: "Arrays", difficulty: "Easy", time: "15 mins", description: "Find two numbers in an array that add up to a specific target.", buttonText: "Practice" },
    { title: "Valid BST", topic: "Trees", difficulty: "Medium", time: "20 mins", description: "Determine if a binary tree is a valid binary search tree.", buttonText: "Practice" },
    { title: "Merge Intervals", topic: "Arrays", difficulty: "Medium", time: "30 mins", description: "Merge all overlapping intervals into one.", buttonText: "Practice" },
    { title: "LRU Cache", topic: "Design", difficulty: "Hard", time: "45 mins", description: "Design and implement a data structure for LRU cache.", buttonText: "Practice" },
    { title: "Number of Islands", topic: "Graphs", difficulty: "Medium", time: "40 mins", description: "Given an m x n 2D binary grid, return the number of islands.", buttonText: "Practice" },
    { title: "Coin Change", topic: "Dynamic Programming", difficulty: "Medium", time: "30 mins", description: "Find the fewest number of coins to make up a given amount.", buttonText: "Practice" },
  ],
  "Aptitude": [
    { title: "Time and Work", topic: "Quantitative", difficulty: "Medium", time: "20 mins", description: "Problems involving efficiency, multiple workers and wages.", buttonText: "Practice" },
    { title: "Number Series", topic: "Logical Reasoning", difficulty: "Easy", time: "10 mins", description: "Identify the pattern in a sequence of numbers.", buttonText: "Practice" },
    { title: "Reading Comprehension", topic: "Verbal Ability", difficulty: "Medium", time: "25 mins", description: "Read passages and answer questions based on the text.", buttonText: "Practice" },
    { title: "Profit and Loss", topic: "Quantitative", difficulty: "Medium", time: "15 mins", description: "Calculate final profit percentage and successive discounts.", buttonText: "Practice" },
    { title: "Syllogism", topic: "Logical Reasoning", difficulty: "Hard", time: "30 mins", description: "Draw conclusions based on given statements.", buttonText: "Practice" },
    { title: "Error Spotting", topic: "Verbal Ability", difficulty: "Easy", time: "10 mins", description: "Find grammatical errors in given sentences.", buttonText: "Practice" },
  ],
  "Interview Questions": [
    { title: "Tell me about yourself", topic: "HR", difficulty: "Beginner", time: "5 mins", description: "A structured introduction highlighting your professional journey.", buttonText: "View" },
    { title: "System Design: News Feed", topic: "Technical", difficulty: "Advanced", time: "45 mins", description: "Design a real-time news feed system like Twitter or Facebook.", buttonText: "View" },
    { title: "Amazon Leadership Principles", topic: "Company-specific", difficulty: "Intermediate", time: "30 mins", description: "Common questions based on Amazon's 16 Leadership Principles.", buttonText: "View" },
    { title: "Conflict Resolution", topic: "HR", difficulty: "Beginner", time: "10 mins", description: "Describe a time you strongly disagreed with a coworker or manager.", buttonText: "View" },
    { title: "React Lifecycle", topic: "Technical", difficulty: "Intermediate", time: "15 mins", description: "Explain mounting, updating, and unmounting phases in React.", buttonText: "View" },
    { title: "Google 'Googlyness'", topic: "Company-specific", difficulty: "Intermediate", time: "20 mins", description: "Questions focused on culture fit and problem-solving mindset.", buttonText: "View" },
  ]
};

const getCategoryIcon = (category) => {
  switch(category) {
    case "Coding Questions":
      return (
        <svg className="w-6 h-6 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
      );
    case "Aptitude":
      return (
        <svg className="w-6 h-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      );
    case "Interview Questions":
      return (
        <svg className="w-6 h-6 text-pink-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      );
    default:
      return null;
  }
};

const Resources = () => {
  const [activeTab, setActiveTab] = useState("Coding Questions");
  
  // Filter States
  const [searchQuery, setSearchQuery] = useState("");
  const [topicFilter, setTopicFilter] = useState("All");
  const [difficultyFilter, setDifficultyFilter] = useState("All");

  const tabs = ["Coding Questions", "Aptitude", "Interview Questions"];
  const currentData = mockData[activeTab] || [];

  // Reset filters when changing tabs
  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setSearchQuery("");
    setTopicFilter("All");
    setDifficultyFilter("All");
  };

  // Save activity tracking to localStorage
  const handleResourceClick = (item) => {
    const activity = {
      title: item.title,
      category: activeTab,
      timestamp: new Date().toISOString()
    };
    
    try {
      const existingHistory = JSON.parse(localStorage.getItem('activityHistory')) || [];
      existingHistory.unshift(activity); // Add to the top of the history
      // Limit history size to 100 items to prevent storage bloat
      if (existingHistory.length > 100) {
        existingHistory.pop();
      }
      localStorage.setItem('activityHistory', JSON.stringify(existingHistory));
    } catch (e) {
      console.error("Failed to save activity to localStorage", e);
    }
  };

  // Derive dynamic options for dropdowns
  const availableTopics = useMemo(() => {
    return ["All", ...new Set(currentData.map(item => item.topic))];
  }, [currentData]);

  const availableDifficulties = useMemo(() => {
    return ["All", ...new Set(currentData.map(item => item.difficulty))];
  }, [currentData]);

  // Apply Search & Dropdown Filters
  const filteredData = useMemo(() => {
    return currentData.filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            item.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesTopic = topicFilter === "All" || item.topic === topicFilter;
      const matchesDifficulty = difficultyFilter === "All" || item.difficulty === difficultyFilter;
      
      return matchesSearch && matchesTopic && matchesDifficulty;
    });
  }, [currentData, searchQuery, topicFilter, difficultyFilter]);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">
            Resource Library
          </h1>
          <p className="mt-4 text-xl text-gray-500">
            Master the skills you need for your next big opportunity.
          </p>
        </div>

        {/* Tabs / Segmented Controls */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex bg-white p-1 rounded-2xl shadow-sm border border-gray-100 flex-wrap justify-center sm:flex-nowrap">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => handleTabChange(tab)}
                className={`
                  relative px-6 py-3 text-sm font-semibold rounded-xl transition-all duration-300 ease-out flex-1 sm:flex-none whitespace-nowrap
                  ${activeTab === tab 
                    ? 'text-indigo-600 bg-indigo-50 shadow-sm border border-indigo-100/50' 
                    : 'text-gray-500 hover:text-gray-900 hover:bg-gray-50 border border-transparent'}
                `}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Search & Filters Section */}
        <div className="flex flex-col md:flex-row gap-4 mb-10 justify-between items-center bg-white p-4 rounded-3xl shadow-sm border border-gray-100">
          {/* Search Bar */}
          <div className="w-full md:w-1/2 relative group">
            <input 
              type="text"
              placeholder="Search by title or keyword..."
              className="w-full pl-12 pr-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-sm bg-gray-50/50 group-hover:bg-white"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <svg className="w-5 h-5 text-gray-400 absolute left-4 top-[14px] group-focus-within:text-indigo-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          
          {/* Dropdown Filters */}
          <div className="flex flex-col sm:flex-row w-full md:w-auto gap-4">
            <select 
              className="w-full sm:w-44 px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 bg-gray-50/50 hover:bg-white text-sm text-gray-700 transition-all cursor-pointer appearance-none"
              style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: `right 1rem center`, backgroundRepeat: `no-repeat`, backgroundSize: `1.2em 1.2em`, paddingRight: `2.5rem` }}
              value={topicFilter}
              onChange={(e) => setTopicFilter(e.target.value)}
            >
              {availableTopics.map(topic => (
                <option key={topic} value={topic}>{topic === 'All' ? 'All Categories' : topic}</option>
              ))}
            </select>

            <select 
              className="w-full sm:w-44 px-4 py-3 border border-gray-200 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 bg-gray-50/50 hover:bg-white text-sm text-gray-700 transition-all cursor-pointer appearance-none"
              style={{ backgroundImage: `url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e")`, backgroundPosition: `right 1rem center`, backgroundRepeat: `no-repeat`, backgroundSize: `1.2em 1.2em`, paddingRight: `2.5rem` }}
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
            >
              {availableDifficulties.map(diff => (
                <option key={diff} value={diff}>{diff === 'All' ? 'All Difficulties' : diff}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Empty State */}
        {filteredData.length === 0 && (
          <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm transition-opacity duration-300">
            <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="h-8 w-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-gray-900">No resources found</h3>
            <p className="mt-2 text-gray-500 text-sm max-w-sm mx-auto">Try adjusting your search query or expanding your filter criteria to find what you're looking for.</p>
            <button 
              onClick={() => { setSearchQuery(""); setTopicFilter("All"); setDifficultyFilter("All"); }}
              className="mt-6 inline-flex items-center px-6 py-2.5 border border-transparent text-sm font-semibold rounded-xl text-indigo-700 bg-indigo-50 hover:bg-indigo-100 transition-colors"
            >
              Clear filters
            </button>
          </div>
        )}

        {/* Responsive Grid of Cards */}
        {filteredData.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 transition-opacity duration-300" key={`${activeTab}-${searchQuery}-${topicFilter}-${difficultyFilter}`}>
            {filteredData.map((item, index) => (
              <div 
                key={index} 
                className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-2 hover:border-indigo-100 transition-all duration-300 flex flex-col h-full group"
              >
                {/* Header: Icon & Topic Badge */}
                <div className="flex justify-between items-start mb-5 gap-2 flex-wrap">
                  <div className={`p-3 rounded-2xl shadow-sm border border-white/50
                    ${activeTab === 'Coding Questions' ? 'bg-indigo-50' : 
                      activeTab === 'Aptitude' ? 'bg-purple-50' : 'bg-pink-50'}`}
                  >
                    {getCategoryIcon(activeTab)}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-gray-50 text-gray-600 border border-gray-200/60 shadow-sm">
                      {item.topic}
                    </span>
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold shadow-sm
                      ${(item.difficulty === 'Easy' || item.difficulty === 'Beginner') ? 'bg-emerald-50 text-emerald-700 border border-emerald-100' : 
                        (item.difficulty === 'Medium' || item.difficulty === 'Intermediate') ? 'bg-amber-50 text-amber-700 border border-amber-100' : 
                        (item.difficulty === 'Hard' || item.difficulty === 'Advanced') ? 'bg-rose-50 text-rose-700 border border-rose-100' : 
                        'bg-blue-50 text-blue-700 border border-blue-100'
                      }
                    `}>
                      {item.difficulty}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-indigo-600 transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm flex-grow mb-6 leading-relaxed line-clamp-3">
                  {item.description}
                </p>
                
                {/* Footer */}
                <div className="mt-auto pt-4 border-t border-gray-50 flex items-center justify-between">
                  <span className="text-sm font-medium text-gray-400 flex items-center">
                    <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {item.time}
                  </span>
                  <button 
                    onClick={() => handleResourceClick(item)}
                    className={`font-semibold py-2.5 px-6 rounded-xl transition-all duration-300 shadow-sm
                      ${item.buttonText === 'View' 
                        ? 'bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:shadow-md' 
                        : 'bg-indigo-600 text-white border border-transparent hover:bg-indigo-700 hover:shadow-md hover:shadow-indigo-600/20'
                      }`}
                  >
                    {item.buttonText}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
        
      </div>
    </div>
  );
};

export default Resources;
