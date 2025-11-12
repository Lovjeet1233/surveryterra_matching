import React, { useState, useMemo } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { Sidebar } from '@/components/Sidebar';
import { Header } from '@/components/Header';
import { SurveyCard } from '@/components/SurveyCard';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Input } from '@/components/ui/input';
import { Search, Filter, SortDesc, Loader2 } from 'lucide-react';

// Fetch projects function
const fetchProjects = async () => {
  // Use proxy endpoint (vite will redirect /api to the local backend server)
  const apiUrl = '/api/projects?status=active&limit=50';
  
  const response = await fetch(apiUrl, {
    method: "GET",
    headers: {
      "Content-Type": "application/json"
    }
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch projects: ${response.status} ${response.statusText}`);
  }

  const result = await response.json();
  
  if (result.success) {
    // Extract all child projects from group projects and single projects
    const allProjects = result.data.flatMap(project => {
      if (project.projectType === 'group' && project.childProjects) {
        return project.childProjects;
      }
      return project;
    }).filter(project => project.projectType === 'single'); // Only show single projects

    return allProjects;
  } else {
    throw new Error(result.error || 'Failed to load projects');
  }
};

// Fetch user profile
const fetchUserProfile = async () => {
  const token = localStorage.getItem('authToken');
  if (!token) return null;

  const response = await fetch('http://localhost:5175/user/profile', {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });

  if (response.ok) {
    return await response.json();
  }
  return null;
};

// Match project targeting with user profile
const matchesUserProfile = (project: any, userProfile: any): boolean => {
  if (!project.targeting || !userProfile?.onboarding) return true;

  const targeting = project.targeting;
  const onboarding = userProfile.onboarding;

  // If targeting has targetingGroups (complex targeting)
  if (targeting.targetingGroups && Array.isArray(targeting.targetingGroups)) {
    // Check if user matches any of the targeting groups
    return targeting.targetingGroups.some((group: any) => {
      if (!group.criteria) return false;

      let matches = true;

      // Check Gender
      if (group.criteria.Gender && Array.isArray(group.criteria.Gender)) {
        const userGender = onboarding.gender?.toLowerCase();
        const targetGenders = group.criteria.Gender.map((g: string) => g.toLowerCase());
        if (userGender && !targetGenders.includes(userGender)) {
          matches = false;
        }
      }

      // Check Age
      if (group.criteria.Age && Array.isArray(group.criteria.Age) && onboarding.age) {
        const userAge = parseInt(onboarding.age);
        const matchesAge = group.criteria.Age.some((ageRange: string) => {
          if (ageRange.includes('-')) {
            const [min, max] = ageRange.split('-').map(a => parseInt(a.trim()));
            return userAge >= min && userAge <= max;
          } else if (ageRange.includes('older') || ageRange.includes('+')) {
            const min = parseInt(ageRange.match(/\d+/)?.[0] || '0');
            return userAge >= min;
          } else if (ageRange.includes('under')) {
            const max = parseInt(ageRange.match(/\d+/)?.[0] || '0');
            return userAge < max;
          }
          return false;
        });
        if (!matchesAge) {
          matches = false;
        }
      }

      // Check Employment Status
      if (group.criteria.EmploymentStatus && onboarding.employmentStatus) {
        const targetStatuses = Array.isArray(group.criteria.EmploymentStatus) 
          ? group.criteria.EmploymentStatus 
          : [group.criteria.EmploymentStatus];
        const matchesEmployment = targetStatuses.some((status: string) => 
          status.toLowerCase() === onboarding.employmentStatus?.toLowerCase() ||
          onboarding.employmentStatus?.toLowerCase().includes(status.toLowerCase())
        );
        if (!matchesEmployment) {
          matches = false;
        }
      }

      // Check Income Range
      if (group.criteria.Income && onboarding.incomeRange) {
        const targetIncome = Array.isArray(group.criteria.Income) 
          ? group.criteria.Income 
          : [group.criteria.Income];
        const matchesIncome = targetIncome.some((income: string) =>
          income.toLowerCase() === onboarding.incomeRange?.toLowerCase() ||
          onboarding.incomeRange?.toLowerCase().includes(income.toLowerCase())
        );
        if (!matchesIncome) {
          matches = false;
        }
      }

      // Check Education Level
      if (group.criteria.Education && onboarding.educationLevel) {
        const targetEducation = Array.isArray(group.criteria.Education) 
          ? group.criteria.Education 
          : [group.criteria.Education];
        const matchesEducation = targetEducation.some((edu: string) =>
          edu.toLowerCase() === onboarding.educationLevel?.toLowerCase() ||
          onboarding.educationLevel?.toLowerCase().includes(edu.toLowerCase())
        );
        if (!matchesEducation) {
          matches = false;
        }
      }

      // Check Ethnicity
      if (group.criteria.Ethnicity && onboarding.ethnicity) {
        const targetEthnicity = Array.isArray(group.criteria.Ethnicity) 
          ? group.criteria.Ethnicity 
          : [group.criteria.Ethnicity];
        const matchesEthnicity = targetEthnicity.some((eth: string) =>
          eth.toLowerCase() === onboarding.ethnicity?.toLowerCase() ||
          onboarding.ethnicity?.toLowerCase().includes(eth.toLowerCase())
        );
        if (!matchesEthnicity) {
          matches = false;
        }
      }

      // Check Marital Status
      if (group.criteria.MaritalStatus && onboarding.maritalStatus) {
        const targetMarital = Array.isArray(group.criteria.MaritalStatus) 
          ? group.criteria.MaritalStatus 
          : [group.criteria.MaritalStatus];
        const matchesMarital = targetMarital.some((status: string) =>
          status.toLowerCase() === onboarding.maritalStatus?.toLowerCase()
        );
        if (!matchesMarital) {
          matches = false;
        }
      }

      // Check Number of Children
      if (group.criteria.Children && onboarding.numberOfChildren) {
        const targetChildren = Array.isArray(group.criteria.Children) 
          ? group.criteria.Children 
          : [group.criteria.Children];
        const matchesChildren = targetChildren.some((childCount: string) => {
          // Handle "0", "1", "2", "3", "4", "5+"
          if (childCount === onboarding.numberOfChildren) return true;
          if (childCount.includes('+') && onboarding.numberOfChildren === '5+') return true;
          if (childCount.toLowerCase().includes('none') && onboarding.numberOfChildren === '0') return true;
          return false;
        });
        if (!matchesChildren) {
          matches = false;
        }
      }

      // Check Industry
      if (group.criteria.Industry && onboarding.industry) {
        const targetIndustries = Array.isArray(group.criteria.Industry) 
          ? group.criteria.Industry 
          : [group.criteria.Industry];
        const matchesIndustry = targetIndustries.some((ind: string) =>
          ind.toLowerCase() === onboarding.industry?.toLowerCase()
        );
        if (!matchesIndustry) {
          matches = false;
        }
      }

      // Check Residence Type
      if (group.criteria.ResidenceType && onboarding.residenceType) {
        const targetResidence = Array.isArray(group.criteria.ResidenceType) 
          ? group.criteria.ResidenceType 
          : [group.criteria.ResidenceType];
        const matchesResidence = targetResidence.some((res: string) =>
          res.toLowerCase() === onboarding.residenceType?.toLowerCase()
        );
        if (!matchesResidence) {
          matches = false;
        }
      }

      // Check Country/Location
      if (group.criteria.Country && onboarding.country) {
        const targetCountries = Array.isArray(group.criteria.Country) 
          ? group.criteria.Country 
          : [group.criteria.Country];
        const matchesCountry = targetCountries.some((country: string) =>
          country.toLowerCase() === onboarding.country?.toLowerCase() ||
          onboarding.country?.toLowerCase().includes(country.toLowerCase())
        );
        if (!matchesCountry) {
          matches = false;
        }
      }

      return matches;
    });
  }

  return true;
};

const Surveys = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const navigate = useNavigate();

  // Fetch projects with caching
  const { data: projects = [], isLoading: loading, error } = useQuery<any[]>({
    queryKey: ['surveys'],
    queryFn: fetchProjects,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
    refetchOnMount: false,
  });

  // Fetch user profile
  const { data: userProfile } = useQuery({
    queryKey: ['userProfile'],
    queryFn: fetchUserProfile,
    staleTime: 10 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
  });

  // Filter projects based on search term
  const filteredProjects = useMemo(() => {
    if (searchTerm.trim() === '') {
      return projects;
    }
    return projects.filter(project =>
      project.projectName?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.country?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.projectCategory?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm, projects]);

  // Get matched projects for "Best For You"
  const matchedProjects = useMemo(() => {
    return filteredProjects.filter(project => matchesUserProfile(project, userProfile));
  }, [filteredProjects, userProfile]);

  // Helper functions
  const getDurationFromLOI = (loi) => {
    if (!loi) return "10 min";
    return `${loi} min`;
  };

  const getRewardFromCPI = (cpi, currency = 'USD') => {
    if (!cpi) return "$0.50";
    return `${currency === 'USD' ? '$' : ''}${cpi.toFixed(2)}`;
  };

  const getRating = (project) => {
    if (project.ir >= 80) return 5;
    if (project.ir >= 70) return 4;
    if (project.ir >= 60) return 3;
    return 4;
  };

  const getTotalRatings = (project) => {
    return Math.floor(Math.random() * 200) + 50;
  };

  const getProjectsByDuration = (durationFilter) => {
    return filteredProjects.filter(project => {
      const loi = project.loi || project.LOI || 10;
      switch (durationFilter) {
        case 'short':
          return loi <= 10;
        case 'medium':
          return loi >= 11 && loi <= 20;
        case 'long':
          return loi > 20;
        default:
          return true;
      }
    });
  };

  if (loading) {
    return (
      <div className="flex h-screen bg-background overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto p-6">
            <div className="max-w-7xl mx-auto flex items-center justify-center h-64">
              <div className="flex flex-col items-center gap-4">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
                <p className="text-muted-foreground">Loading surveys...</p>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex h-screen bg-background overflow-hidden">
        <Sidebar />
        <div className="flex-1 flex flex-col overflow-hidden">
          <Header />
          <main className="flex-1 overflow-y-auto p-6">
            <div className="max-w-7xl mx-auto flex items-center justify-center h-64">
              <div className="text-center space-y-4">
                <p className="text-red-500 font-medium">Error loading surveys</p>
                <p className="text-sm text-muted-foreground">{error?.message || 'An unknown error occurred'}</p>
                <div className="flex gap-2 justify-center">
                  <Button onClick={() => window.location.reload()}>
                    Retry
                  </Button>
                </div>
                <div className="mt-4 p-4 bg-yellow-50 border border-yellow-200 rounded-lg text-left">
                  <p className="text-sm font-medium text-yellow-800 mb-2">Troubleshooting:</p>
                  <ul className="text-xs text-yellow-700 space-y-1">
                    <li>• Make sure your dev server is running with the proxy config</li>
                    <li>• Check if the token is valid and not expired</li>
                    <li>• Verify the API endpoint is accessible</li>
                  </ul>
                </div>
              </div>
            </div>
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto p-6">
          <div className="max-w-7xl mx-auto space-y-6">
            {/* Header Section */}
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-foreground">Available Surveys</h1>
                <p className="text-muted-foreground mt-1">
                  {filteredProjects.length} surveys available
                </p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" size="icon">
                  <Filter className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="icon">
                  <SortDesc className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                type="text"
                placeholder="Search surveys by name, country, or category..."
                className="pl-10"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Tabs */}
            <Tabs defaultValue="all" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="all">
                  All Surveys ({filteredProjects.length})
                </TabsTrigger>
                <TabsTrigger value="best-for-you">
                  Best For You ({matchedProjects.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="all" className="mt-6">
                {filteredProjects.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">No surveys found matching your search.</p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filteredProjects.map((project) => (
                      <SurveyCard
                        key={project._id}
                        title={project.projectName}
                        language={project.language}
                        targeting={project.targeting}
                        LOI={project.LOI || project.loi}
                        IR={project.IR || project.ir}
                        duration={getDurationFromLOI(project.loi || project.LOI)}
                        reward={getRewardFromCPI(project.cpi || project.CPI)}
                        rating={getRating(project)}
                        totalRatings={getTotalRatings(project)}
                        category={project.projectCategory}
                        country={project.country}
                        sampleSize={project.sampleSize}
                      />
                    ))}
                  </div>
                )}
              </TabsContent>

              <TabsContent value="best-for-you" className="mt-6">
                {!userProfile?.onboarding ? (
                  <div className="text-center py-12">
                    <div className="max-w-md mx-auto space-y-6">
                      <div className="w-20 h-20 mx-auto bg-primary/10 rounded-full flex items-center justify-center">
                        <svg className="w-10 h-10 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                      <div>
                        <p className="text-xl font-semibold text-foreground mb-2">Complete Your Profile</p>
                        <p className="text-muted-foreground mb-6">
                          Complete your onboarding to see surveys that match your profile and increase your chances of qualifying!
                        </p>
                        <Button 
                          onClick={() => navigate('/onboarding')}
                          size="lg"
                          className="px-8"
                        >
                          Complete Onboarding Now
                        </Button>
                      </div>
                      <div className="pt-4 border-t">
                        <p className="text-sm text-muted-foreground">
                          ⏱️ Takes only 2-3 minutes • 🎯 Get personalized survey matches
                        </p>
                      </div>
                    </div>
                  </div>
                ) : matchedProjects.length === 0 ? (
                  <div className="text-center py-12">
                    <p className="text-muted-foreground">No matching surveys found for your profile.</p>
                  </div>
                ) : (
                  <div>
                    <div className="mb-4 p-4 bg-green-50 border border-green-200 rounded-lg">
                      <p className="text-sm font-medium text-green-800">
                        ✨ These surveys match your profile! You have a higher chance of qualifying.
                      </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {matchedProjects.map((project) => (
                        <SurveyCard
                          key={project._id}
                          title={project.projectName}
                          language={project.language}
                          targeting={project.targeting}
                          LOI={project.LOI || project.loi}
                          IR={project.IR || project.ir}
                          duration={getDurationFromLOI(project.loi || project.LOI)}
                          reward={getRewardFromCPI(project.cpi || project.CPI)}
                          rating={getRating(project)}
                          totalRatings={getTotalRatings(project)}
                          category={project.projectCategory}
                          country={project.country}
                          sampleSize={project.sampleSize}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </TabsContent>
            </Tabs>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Surveys;