import React, { useState } from 'react';
import { Clock, Star, MapPin, Users, Globe, Target, Eye } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';

interface SurveyCardProps {
  title: string;
  language?: string;
  targeting?: any;
  LOI?: number;
  IR?: number;
  duration?: string;
  reward?: string;
  rating?: number;
  totalRatings?: number;
  category?: string;
  country?: string;
  sampleSize?: number;
}

const formatValue = (value: any, defaultText = "Value not found") => {
  if (value === null || value === undefined || value === '') return defaultText;
  return value;
};

const formatTargeting = (targeting: any) => {
  if (!targeting || (typeof targeting === 'object' && Object.keys(targeting).length === 0)) {
    return { type: 'none', display: "Value not found" };
  }
  
  if (typeof targeting === 'string') {
    return { type: 'string', display: targeting };
  }
  
  // Check if it's a complex targeting object with targetingGroups
  if (targeting.targetingGroups && Array.isArray(targeting.targetingGroups)) {
    const groups = targeting.targetingGroups;
    const studyType = targeting.surveyStudyType?.Name || 'N/A';
    const totalGroups = targeting.totalGroups || groups.length;
    
    // Extract unique demographics
    const genders = new Set<string>();
    const ages = new Set<string>();
    
    groups.forEach((group: any) => {
      if (group.criteria) {
        if (group.criteria.Gender) {
          group.criteria.Gender.forEach((g: string) => genders.add(g));
        }
        if (group.criteria.Age) {
          group.criteria.Age.forEach((a: string) => ages.add(a));
        }
      }
    });
    
    return {
      type: 'complex',
      studyType,
      totalGroups,
      genders: Array.from(genders),
      ages: Array.from(ages),
      groups
    };
  }
  
  // For other object types
  if (typeof targeting === 'object') {
    return {
      type: 'simple',
      display: Object.entries(targeting)
        .map(([key, value]) => `${key}: ${value}`)
        .join(', ')
    };
  }
  
  return { type: 'string', display: JSON.stringify(targeting) };
};

// Component to render targeting details in modal
const TargetingDetailsModal: React.FC<{ targeting: any; projectName: string }> = ({ targeting, projectName }) => {
  const targetingData = formatTargeting(targeting);
  
  if (targetingData.type === 'none' || targetingData.type === 'string' || targetingData.type === 'simple') {
    return (
      <div className="text-center py-8 text-muted-foreground">
        {targetingData.display || "No detailed targeting information available"}
      </div>
    );
  }

  if (targetingData.type === 'complex') {
    return (
      <div className="space-y-4">
        {/* Overview Section */}
        <div className="bg-primary/5 rounded-lg p-4 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Study Type:</span>
            <Badge variant="secondary">{targetingData.studyType}</Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Total Quota Groups:</span>
            <span className="text-sm font-bold">{targetingData.totalGroups}</span>
          </div>
          {targetingData.genders.length > 0 && (
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Target Genders:</span>
              <div className="flex gap-1">
                {targetingData.genders.map((g: string) => (
                  <Badge key={g} variant="outline" className="text-xs">{g}</Badge>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Quota Groups */}
        <div>
          <h4 className="font-semibold mb-3 text-sm">Quota Groups Breakdown:</h4>
          <ScrollArea className="h-[400px] pr-4">
            <div className="space-y-3">
              {targetingData.groups.map((group: any, index: number) => (
                <Card key={group.subQuotaID || index} className="p-3 border-l-4 border-l-primary/50">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium text-muted-foreground">
                        Group #{index + 1}
                      </span>
                      <Badge variant={group.current >= group.max ? "destructive" : "default"} className="text-xs">
                        {group.current || 0} / {group.max || 0}
                      </Badge>
                    </div>
                    
                    {group.criteria && (
                      <div className="space-y-1.5">
                        {Object.entries(group.criteria).map(([key, values]: [string, any]) => (
                          <div key={key} className="flex items-start gap-2">
                            <span className="text-xs font-medium min-w-[60px]">{key}:</span>
                            <div className="flex flex-wrap gap-1">
                              {Array.isArray(values) ? (
                                values.map((val: string, i: number) => (
                                  <Badge key={i} variant="secondary" className="text-xs">
                                    {val}
                                  </Badge>
                                ))
                              ) : (
                                <Badge variant="secondary" className="text-xs">
                                  {String(values)}
                                </Badge>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                    
                    {/* Progress bar */}
                    <div className="mt-2">
                      <div className="w-full bg-gray-200 rounded-full h-1.5">
                        <div 
                          className="bg-primary h-1.5 rounded-full transition-all" 
                          style={{ width: `${Math.min((group.current / group.max) * 100, 100)}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </ScrollArea>
        </div>
      </div>
    );
  }

  return null;
};

export const SurveyCard: React.FC<SurveyCardProps> = ({
  title,
  language,
  targeting,
  LOI,
  IR,
  duration,
  reward,
  rating = 4,
  totalRatings = 100,
  category,
  country,
  sampleSize
}) => {
  return (
    <Card className="p-4 hover:shadow-medium transition-all duration-300 cursor-pointer group">
      <div className="flex flex-col gap-3">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h3 className="font-medium text-foreground">
              {formatValue(title, "Value not found")}
            </h3>
            <div className="flex flex-wrap gap-1 mt-1">
              {category && (
                <Badge variant="secondary" className="text-xs">
                  {category}
                </Badge>
              )}
              {country && (
                <Badge variant="outline" className="text-xs">
                  <MapPin size={12} className="mr-1" />
                  {country}
                </Badge>
              )}
            </div>
          </div>
          {reward && (
            <div className="text-right">
              <p className="text-lg font-bold text-green-600">
                {reward}
              </p>
            </div>
          )}
        </div>

        {/* Project Details */}
        <div className="space-y-2 text-sm">
          {/* Language */}
          <div className="flex items-start gap-2">
            <Globe size={14} className="mt-0.5 text-muted-foreground flex-shrink-0" />
            <div className="flex-1">
              <span className="font-medium">Language: </span>
              <span className="text-muted-foreground">{formatValue(language)}</span>
            </div>
          </div>

          {/* View Targeting Button */}
          <div className="flex items-center justify-between pt-2 border-t">
            <span className="text-sm font-medium">Targeting Details</span>
            <Dialog>
              <DialogTrigger asChild>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="h-8"
                  onClick={(e) => e.stopPropagation()}
                >
                  <Eye className="h-4 w-4 mr-2" />
                  View More
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[80vh]">
                <DialogHeader>
                  <DialogTitle>Targeting Details</DialogTitle>
                  <DialogDescription>
                    Complete targeting information for {title}
                  </DialogDescription>
                </DialogHeader>
                <TargetingDetailsModal targeting={targeting} projectName={title} />
              </DialogContent>
            </Dialog>
          </div>

          {/* LOI and IR */}
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Clock size={14} className="text-muted-foreground" />
              <span className="font-medium">LOI: </span>
              <span className="text-muted-foreground">
                {formatValue(LOI, "Value not found")}
                {LOI ? ' min' : ''}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="font-medium">IR: </span>
              <span className="text-muted-foreground">
                {formatValue(IR, "Value not found")}
                {IR ? '%' : ''}
              </span>
            </div>
          </div>

          {/* Sample Size */}
          {sampleSize && (
            <div className="flex items-center gap-2">
              <Users size={14} className="text-muted-foreground" />
              <span className="text-muted-foreground">{sampleSize} participants needed</span>
            </div>
          )}
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 pt-2 border-t">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={14}
                className={i < rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground ml-1">
            {rating}/5 ({totalRatings})
          </span>
        </div>
      </div>
    </Card>
  );
};