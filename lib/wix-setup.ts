/**
 * Wix Data Collection Setup Guide
 *
 * This script provides the exact configuration needed for your Wix data collections.
 * Copy and paste these configurations into your Wix Editor to set up the data collections.
 */

// MemberRoles Data Collection Configuration
export const MEMBER_ROLES_COLLECTION = {
  name: 'MemberRoles',
  displayName: 'Member Roles',
  description: 'Tracks roles assigned to RAPA members for performances and board positions',
  fields: [
    {
      key: 'memberId',
      displayName: 'Member ID',
      type: 'text',
      required: true,
      description: 'Reference to Wix Member _id'
    },
    {
      key: 'role',
      displayName: 'Role Type',
      type: 'text',
      required: true,
      description: 'Type of role: actor, director, producer, board_member'
    },
    {
      key: 'specificRole',
      displayName: 'Specific Role',
      type: 'text',
      required: false,
      description: 'Specific role title: Lead Actress, Executive Director, etc.'
    },
    {
      key: 'performanceId',
      displayName: 'Performance ID',
      type: 'text',
      required: false,
      description: 'Reference to specific performance (optional for board roles)'
    },
    {
      key: 'isActive',
      displayName: 'Is Active',
      type: 'boolean',
      required: true,
      defaultValue: true,
      description: 'Whether this role assignment is currently active'
    },
    {
      key: 'startDate',
      displayName: 'Start Date',
      type: 'dateTime',
      required: true,
      description: 'When the role was assigned'
    },
    {
      key: 'endDate',
      displayName: 'End Date',
      type: 'dateTime',
      required: false,
      description: 'When the role ended (if applicable)'
    }
  ],
  permissions: {
    insert: 'ADMIN',
    update: 'ADMIN',
    remove: 'ADMIN',
    read: 'ANYONE'
  }
};

// Performances Data Collection Configuration (optional enhancement)
export const PERFORMANCES_COLLECTION = {
  name: 'Performances',
  displayName: 'Performances',
  description: 'RAPA performance information',
  fields: [
    {
      key: 'title',
      displayName: 'Performance Title',
      type: 'text',
      required: true
    },
    {
      key: 'description',
      displayName: 'Description',
      type: 'richText',
      required: false
    },
    {
      key: 'performanceType',
      displayName: 'Performance Type',
      type: 'text',
      required: true,
      description: 'live_performance, murder_mystery, trivia_night'
    },
    {
      key: 'startDate',
      displayName: 'Start Date',
      type: 'dateTime',
      required: true
    },
    {
      key: 'endDate',
      displayName: 'End Date',
      type: 'dateTime',
      required: false
    },
    {
      key: 'venue',
      displayName: 'Venue',
      type: 'text',
      required: false
    },
    {
      key: 'ticketPrice',
      displayName: 'Ticket Price',
      type: 'number',
      required: false
    },
    {
      key: 'status',
      displayName: 'Status',
      type: 'text',
      required: true,
      description: 'upcoming, current, completed, cancelled'
    }
  ],
  permissions: {
    insert: 'ADMIN',
    update: 'ADMIN',
    remove: 'ADMIN',
    read: 'ANYONE'
  }
};

// Member Custom Fields Configuration
export const MEMBER_CUSTOM_FIELDS = {
  description: 'Add these custom fields to your Wix Members collection',
  fields: [
    {
      key: 'bio',
      displayName: 'Biography',
      type: 'richText',
      required: false,
      description: 'Member biography and background information'
    },
    {
      key: 'yearsWithRapa',
      displayName: 'Years with RAPA',
      type: 'number',
      required: false,
      description: 'Number of years the member has been with RAPA'
    },
    {
      key: 'profilePicture',
      displayName: 'Profile Picture URL',
      type: 'text',
      required: false,
      description: 'URL to member profile picture in Wix Media Manager'
    },
    {
      key: 'phoneNumber',
      displayName: 'Phone Number',
      type: 'text',
      required: false,
      description: 'Member contact phone number'
    },
    {
      key: 'emergencyContact',
      displayName: 'Emergency Contact',
      type: 'text',
      required: false,
      description: 'Emergency contact information'
    },
    {
      key: 'specialSkills',
      displayName: 'Special Skills',
      type: 'text',
      required: false,
      description: 'Special skills or talents (singing, dancing, instruments, etc.)'
    }
  ]
};

// Sample Data for Testing
export const SAMPLE_MEMBER_ROLES = [
  {
    memberId: 'member-sarah-123',
    role: 'actor',
    specificRole: 'Lead Actress',
    performanceId: 'performance-hamlet-2024',
    isActive: true,
    startDate: new Date('2024-01-15T00:00:00Z')
  },
  {
    memberId: 'member-sarah-123',
    role: 'board_member',
    specificRole: 'Artistic Director',
    isActive: true,
    startDate: new Date('2023-06-01T00:00:00Z')
  },
  {
    memberId: 'member-michael-456',
    role: 'director',
    specificRole: 'Production Director',
    performanceId: 'performance-hamlet-2024',
    isActive: true,
    startDate: new Date('2024-01-01T00:00:00Z')
  },
  {
    memberId: 'member-michael-456',
    role: 'board_member',
    specificRole: 'Executive Director',
    isActive: true,
    startDate: new Date('2022-01-01T00:00:00Z')
  }
];

/**
 * Setup Instructions:
 *
 * 1. In your Wix Editor, go to Content Manager
 * 2. Create a new collection called "MemberRoles"
 * 3. Add each field from MEMBER_ROLES_COLLECTION.fields
 * 4. Set permissions as specified
 * 5. Add custom fields to your Members collection
 * 6. Optionally create the Performances collection
 * 7. Add sample data for testing
 *
 * API Integration:
 * - Update your NEXT_PUBLIC_WIX_CLIENT_ID in .env.local
 * - Ensure your Wix site has the Members app installed
 * - Enable the Data Collections API in your Wix developer settings
 */
