import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const GuardianOverlayPanel = ({ 
  conversation,
  guardianInfo,
  onFlagMessage,
  onAddNote,
  onToggleSupervision,
  onClose,
  isVisible = false,
  className = ""
}) => {
  const [activeTab, setActiveTab] = useState('overview');
  const [newNote, setNewNote] = useState('');
  const [supervisionSettings, setSupervisionSettings] = useState({
    autoFlag: true,
    notifyOnKeywords: true,
    requireApproval: false
  });

  if (!isVisible) return null;

  const { participant, messages = [], guardianNotes = [], flaggedMessages = [] } = conversation;

  const conversationStats = {
    totalMessages: messages?.length,
    userMessages: messages?.filter(m => m?.senderId !== participant?.id)?.length,
    partnerMessages: messages?.filter(m => m?.senderId === participant?.id)?.length,
    flaggedCount: flaggedMessages?.length,
    lastActivity: messages?.length > 0 ? messages?.[messages?.length - 1]?.timestamp : null
  };

  const handleAddNote = () => {
    if (!newNote?.trim()) return;
    
    onAddNote({
      content: newNote?.trim(),
      timestamp: new Date()?.toISOString(),
      guardianId: guardianInfo?.id
    });
    
    setNewNote('');
  };

  const formatDateTime = (timestamp) => {
    return new Date(timestamp)?.toLocaleString('en-SG', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const renderOverviewTab = () => (
    <div className="space-y-4">
      {/* Conversation Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="bg-muted/50 p-3 rounded-lg">
          <div className="flex items-center space-x-2 mb-1">
            <Icon name="MessageCircle" size={14} className="text-primary" />
            <span className="text-xs font-medium text-foreground">Total Messages</span>
          </div>
          <p className="text-lg font-semibold text-foreground">{conversationStats?.totalMessages}</p>
        </div>
        
        <div className="bg-muted/50 p-3 rounded-lg">
          <div className="flex items-center space-x-2 mb-1">
            <Icon name="Flag" size={14} className="text-warning" />
            <span className="text-xs font-medium text-foreground">Flagged</span>
          </div>
          <p className="text-lg font-semibold text-foreground">{conversationStats?.flaggedCount}</p>
        </div>
      </div>

      {/* Participant Info */}
      <div className="bg-muted/50 p-4 rounded-lg">
        <h4 className="text-sm font-medium text-foreground mb-3">Conversation Partner</h4>
        <div className="space-y-2">
          <div className="flex justify-between">
            <span className="text-xs text-muted-foreground">Name:</span>
            <span className="text-xs text-foreground">{participant?.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-muted-foreground">Age:</span>
            <span className="text-xs text-foreground">{participant?.age} years</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-muted-foreground">Location:</span>
            <span className="text-xs text-foreground">{participant?.location}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-xs text-muted-foreground">Membership:</span>
            <span className="text-xs text-foreground capitalize">{participant?.membershipTier}</span>
          </div>
        </div>
      </div>

      {/* Last Activity */}
      {conversationStats?.lastActivity && (
        <div className="bg-muted/50 p-4 rounded-lg">
          <h4 className="text-sm font-medium text-foreground mb-2">Last Activity</h4>
          <p className="text-xs text-muted-foreground">
            {formatDateTime(conversationStats?.lastActivity)}
          </p>
        </div>
      )}
    </div>
  );

  const renderNotesTab = () => (
    <div className="space-y-4">
      {/* Add New Note */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-foreground">Add Guardian Note</h4>
        <textarea
          value={newNote}
          onChange={(e) => setNewNote(e?.target?.value)}
          placeholder="Add your observations or concerns..."
          rows={3}
          className="w-full p-3 bg-background border border-border rounded-lg text-sm text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
        />
        <Button
          variant="outline"
          size="sm"
          onClick={handleAddNote}
          disabled={!newNote?.trim()}
          iconName="Plus"
          iconPosition="left"
          fullWidth
        >
          Add Note
        </Button>
      </div>

      {/* Existing Notes */}
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-foreground">Previous Notes</h4>
        {guardianNotes?.length === 0 ? (
          <p className="text-xs text-muted-foreground text-center py-4">
            No notes added yet
          </p>
        ) : (
          <div className="space-y-2 max-h-40 overflow-y-auto">
            {guardianNotes?.map((note, index) => (
              <div key={index} className="bg-background border border-border p-3 rounded-lg">
                <p className="text-xs text-foreground mb-2">{note?.content}</p>
                <p className="text-xs text-muted-foreground">
                  {formatDateTime(note?.timestamp)}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderSettingsTab = () => (
    <div className="space-y-4">
      <h4 className="text-sm font-medium text-foreground mb-3">Supervision Settings</h4>
      
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-foreground">Auto-flag inappropriate content</p>
            <p className="text-xs text-muted-foreground">Automatically flag potentially concerning messages</p>
          </div>
          <button
            onClick={() => setSupervisionSettings(prev => ({ ...prev, autoFlag: !prev?.autoFlag }))}
            className={`
              relative inline-flex h-6 w-11 items-center rounded-full transition-colors
              ${supervisionSettings?.autoFlag ? 'bg-primary' : 'bg-muted'}
            `}
          >
            <span
              className={`
                inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                ${supervisionSettings?.autoFlag ? 'translate-x-6' : 'translate-x-1'}
              `}
            />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-foreground">Keyword notifications</p>
            <p className="text-xs text-muted-foreground">Get notified when specific keywords appear</p>
          </div>
          <button
            onClick={() => setSupervisionSettings(prev => ({ ...prev, notifyOnKeywords: !prev?.notifyOnKeywords }))}
            className={`
              relative inline-flex h-6 w-11 items-center rounded-full transition-colors
              ${supervisionSettings?.notifyOnKeywords ? 'bg-primary' : 'bg-muted'}
            `}
          >
            <span
              className={`
                inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                ${supervisionSettings?.notifyOnKeywords ? 'translate-x-6' : 'translate-x-1'}
              `}
            />
          </button>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-foreground">Require approval for messages</p>
            <p className="text-xs text-muted-foreground">Messages need guardian approval before sending</p>
          </div>
          <button
            onClick={() => setSupervisionSettings(prev => ({ ...prev, requireApproval: !prev?.requireApproval }))}
            className={`
              relative inline-flex h-6 w-11 items-center rounded-full transition-colors
              ${supervisionSettings?.requireApproval ? 'bg-primary' : 'bg-muted'}
            `}
          >
            <span
              className={`
                inline-block h-4 w-4 transform rounded-full bg-white transition-transform
                ${supervisionSettings?.requireApproval ? 'translate-x-6' : 'translate-x-1'}
              `}
            />
          </button>
        </div>
      </div>

      <Button
        variant="outline"
        size="sm"
        onClick={() => onToggleSupervision(supervisionSettings)}
        fullWidth
        iconName="Save"
        iconPosition="left"
      >
        Save Settings
      </Button>
    </div>
  );

  return (
    <div className={`bg-card border-l border-border h-full flex flex-col ${className}`}>
      {/* Header */}
      <div className="p-4 border-b border-border">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-2">
            <Icon name="Shield" size={18} className="text-warning" />
            <h3 className="text-sm font-semibold text-foreground">Guardian Panel</h3>
          </div>
          <Button
            variant="ghost"
            size="sm"
            iconName="X"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
          />
        </div>

        {/* Guardian Info */}
        <div className="flex items-center space-x-2">
          <div className="w-6 h-6 bg-warning/20 rounded-full flex items-center justify-center">
            <Icon name="User" size={12} className="text-warning" />
          </div>
          <div>
            <p className="text-xs font-medium text-foreground">{guardianInfo?.name}</p>
            <p className="text-xs text-muted-foreground">{guardianInfo?.relationship}</p>
          </div>
        </div>
      </div>
      {/* Tabs */}
      <div className="border-b border-border">
        <div className="flex">
          {[
            { key: 'overview', label: 'Overview', icon: 'BarChart3' },
            { key: 'notes', label: 'Notes', icon: 'FileText' },
            { key: 'settings', label: 'Settings', icon: 'Settings' }
          ]?.map((tab) => (
            <button
              key={tab?.key}
              onClick={() => setActiveTab(tab?.key)}
              className={`
                flex-1 flex items-center justify-center space-x-1 px-3 py-2 text-xs font-medium border-b-2 transition-colors
                ${activeTab === tab?.key
                  ? 'border-primary text-primary bg-primary/5' :'border-transparent text-muted-foreground hover:text-foreground hover:bg-muted/50'
                }
              `}
            >
              <Icon name={tab?.icon} size={12} />
              <span>{tab?.label}</span>
            </button>
          ))}
        </div>
      </div>
      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-4">
        {activeTab === 'overview' && renderOverviewTab()}
        {activeTab === 'notes' && renderNotesTab()}
        {activeTab === 'settings' && renderSettingsTab()}
      </div>
    </div>
  );
};

export default GuardianOverlayPanel;