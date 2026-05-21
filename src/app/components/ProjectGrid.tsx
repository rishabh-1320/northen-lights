import { ProjectCard } from './ProjectCard';
import { LayoutGrid, List, SlidersHorizontal, ChevronDown, Plus } from 'lucide-react';
import { NewProjectModal } from './NewProjectModal';
import { useState } from 'react';
import type { Project } from '../App';

interface ProjectGridProps {
  onProjectClick: (project: Project) => void;
  onOpenCanvas?: (project: Project) => void;
}

const projects: Project[] = [
  {
    id: 1,
    name: 'Mobile App Redesign',
    thumbnail: 'https://images.unsplash.com/photo-1605108222700-0d605d9ebafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY2MTQ0MjU2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    lastModified: '2h',
    owner: 'Sarah Chen',
    duration: '5:32',
    transcript: `00:00 - Welcome to the mobile app redesign presentation
00:15 - Starting with the user research findings
00:45 - Key pain points identified in the current design
01:20 - New navigation structure and information architecture
02:00 - Color palette and typography choices
02:45 - Component library overview
03:30 - Responsive design considerations
04:15 - Accessibility improvements and testing results
05:00 - Next steps and implementation timeline`,
    summary: `This mobile app redesign presentation covers comprehensive UX improvements based on user research.
Key highlights include a new navigation structure, refined color palette and typography system.
The presentation showcases an updated component library with responsive design considerations.
Accessibility improvements and testing results demonstrate commitment to inclusive design.
Implementation timeline outlined for Q1 2025 rollout with phased approach.`,
    mom: `Meeting Date: December 20, 2024
Attendees: Sarah Chen (Lead Designer), Mike Johnson (Developer), Emma Davis (PM), Alex Brown (UX Researcher)
Agenda: Review mobile app redesign proposals and gather team feedback
Key Discussion Points:
- User research revealed 3 major pain points in current navigation
- New design system will improve consistency across iOS and Android
- Accessibility score improved from 72% to 94% with new components
- Timeline for implementation spans 8 weeks with 2-week sprints
Action Items:
- Sarah Chen: Finalize component library by Dec 27, 2024
- Mike Johnson: Set up development environment by Dec 23, 2024
- Emma Davis: Schedule stakeholder presentation for Jan 5, 2025
Next Meeting: January 3, 2025 at 10:00 AM`,
    actions: `HIGH PRIORITY - Finalize component library design files - Sarah Chen - Due: Dec 27, 2024
HIGH PRIORITY - Review accessibility compliance documentation - Alex Brown - Due: Dec 22, 2024
MEDIUM - Set up React Native development environment - Mike Johnson - Due: Dec 23, 2024
MEDIUM - Prepare stakeholder presentation deck - Emma Davis - Due: Jan 2, 2025
LOW - Update project documentation on Confluence - Team - Due: Dec 30, 2024
LOW - Schedule user testing sessions for MVP - Alex Brown - Due: Jan 5, 2025`,
  },
  {
    id: 2,
    name: 'Website Redesign',
    thumbnail: 'https://images.unsplash.com/photo-1678690832311-bb6e361989ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwZGVzaWdufGVufDF8fHx8MTc2NjE3MTQwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    lastModified: '5h',
    owner: 'You',
    duration: '5:43',
    transcript: `00:00 - Overview of the website redesign project`,
    summary: `Website redesign project focuses on improving user experience and conversion rates.
Analytics reveal key opportunities in homepage hero section and product page layouts.
Competitor analysis informs strategic positioning and feature prioritization.
Mobile-first approach ensures responsive design across all device sizes.
SEO improvements and performance optimizations integrated throughout.`,
    mom: `Meeting Date: December 20, 2024
Attendees: Project Team, Stakeholders, Marketing Lead
Agenda: Review website redesign progress and finalize launch timeline
Key Discussion Points:
- Homepage conversion rate expected to improve by 25%
- Mobile traffic accounts for 68% of visitors
- Content strategy aligns with Q1 marketing campaigns
- Performance improvements reduce page load time by 40%
Action Items:
- Finalize homepage design by Dec 24, 2024
- Complete SEO audit by Dec 28, 2024
- Schedule user testing for Jan 2, 2025
Next Meeting: January 8, 2025 at 3:00 PM`,
    actions: `HIGH PRIORITY - Complete homepage final designs - Design Team - Due: Dec 24, 2024
HIGH PRIORITY - Conduct SEO audit and optimization - Marketing - Due: Dec 28, 2024
MEDIUM - Set up A/B testing framework - Developer - Due: Dec 30, 2024
MEDIUM - Prepare launch communication plan - Marketing - Due: Jan 3, 2025
LOW - Update analytics tracking codes - Developer - Due: Jan 5, 2025`,
  },
  {
    id: 3,
    name: 'Dashboard UI Kit',
    thumbnail: 'https://images.unsplash.com/photo-1667271361164-cc0588fa7190?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmQlMjBkZXNpZ258ZW58MXx8fHwxNzY2MTg4NDM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    lastModified: '1d',
    owner: 'Mike Johnson',
    duration: '5:15',
    transcript: `00:00 - Introduction to the Dashboard UI Kit`,
    summary: `Dashboard UI Kit provides comprehensive components for data-driven applications.
Design system foundations ensure consistency and scalability across products.
Extensive chart and visualization components support complex data displays.
Form controls include validation states and accessibility features.
Dark mode support with theme customization capabilities included.`,
    mom: `Meeting Date: December 19, 2024
Attendees: Mike Johnson (Lead), Design Team, Product Managers
Agenda: Present Dashboard UI Kit and gather feedback
Key Discussion Points:
- 45+ reusable components documented and ready
- Dark mode implementation follows accessibility standards
- Chart library integrated with real-time data capabilities
- Documentation includes code examples and best practices
Action Items:
- Complete Storybook documentation by Dec 26, 2024
- Conduct workshop for development team by Dec 29, 2024
- Publish to internal NPM registry by Jan 2, 2025
Next Meeting: January 6, 2025 at 11:00 AM`,
    actions: `HIGH PRIORITY - Finish Storybook documentation - Mike Johnson - Due: Dec 26, 2024
MEDIUM - Schedule component library workshop - PM Team - Due: Dec 29, 2024
MEDIUM - Publish package to NPM registry - DevOps - Due: Jan 2, 2025
LOW - Create video tutorials for key components - Design Team - Due: Jan 10, 2025`,
  },
  {
    id: 4,
    name: 'Design System Components',
    thumbnail: 'https://images.unsplash.com/photo-1625009431843-18569fd7331b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBtb2NrdXV8ZW58MXx8fHwxNzY2MTI5MTM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    lastModified: '2d',
    owner: 'You',
    duration: '5:47',
    transcript: `00:00 - Design system component library walkthrough
00:25 - Button variations and interactive states
01:10 - Typography scale and font pairings
01:50 - Color tokens and semantic color usage
02:30 - Spacing system and layout grids
03:15 - Icon library and illustration guidelines
04:00 - Animation and motion principles
04:40 - Component variants and composition patterns
05:30 - Version control and update process`,
    summary: `Design system component library establishes foundational UI elements.
Typography scale and font pairings create visual hierarchy and readability.
Color tokens enable consistent theming across all product surfaces.
Spacing system and layout grids ensure harmonious compositions.
Animation principles add polish and guide user attention effectively.`,
    mom: `Meeting Date: December 18, 2024
Attendees: Design Team, Engineering Leads, Product Directors
Agenda: Review design system components and adoption strategy
Key Discussion Points:
- Component library covers 90% of common UI patterns
- Version control process established for systematic updates
- Migration path defined for legacy products
- Training sessions scheduled for Q1 2025
Action Items:
- Create migration guide for existing projects by Dec 27, 2024
- Schedule training sessions with engineering teams
- Establish governance committee for design system
Next Meeting: January 15, 2025 at 2:00 PM`,
    actions: `HIGH PRIORITY - Complete migration guide documentation - Design Team - Due: Dec 27, 2024
HIGH PRIORITY - Schedule Q1 training sessions - Design Ops - Due: Dec 30, 2024
MEDIUM - Set up governance committee - Leadership - Due: Jan 10, 2025
LOW - Create component showcase website - Developer - Due: Jan 15, 2025`,
  },
  {
    id: 5,
    name: 'User Interface Concept',
    thumbnail: 'https://images.unsplash.com/photo-1602576666092-bf6447a729fc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc2NjIxNDc5Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    lastModified: '3d',
    owner: 'Emma Davis',
    duration: '5:58',
    transcript: `00:00 - Presenting the new user interface concept
00:35 - Inspiration and design direction
01:20 - User flow and interaction patterns
02:00 - Microinteractions and feedback mechanisms
02:40 - Gesture controls and touch interactions
03:25 - Loading states and skeleton screens
04:10 - Error handling and empty states
04:50 - Onboarding experience design
05:35 - Future iterations and improvements`,
    summary: `User interface concept introduces fresh interaction patterns and visual direction.
Microinteractions provide immediate feedback and enhance user experience.
Gesture controls leverage modern touch capabilities for intuitive navigation.
Loading states and skeleton screens maintain perceived performance.
Onboarding experience designed to reduce time-to-value for new users.`,
    mom: `Meeting Date: December 17, 2024
Attendees: Emma Davis (Designer), UX Team, Product Stakeholders
Agenda: Present UI concept and discuss implementation feasibility
Key Discussion Points:
- New interaction patterns tested with 25 users
- Gesture controls reduced common task time by 30%
- Onboarding flow tested with 87% completion rate
- Technical feasibility confirmed by engineering team
Action Items:
- Refine microinteraction animations by Dec 23, 2024
- Create interactive prototype for stakeholder review
- Schedule usability testing sessions for Jan 2025
Next Meeting: January 12, 2025 at 10:00 AM`,
    actions: `HIGH PRIORITY - Refine microinteraction animations - Emma Davis - Due: Dec 23, 2024
MEDIUM - Build interactive prototype in Figma - Design Team - Due: Dec 28, 2024
MEDIUM - Schedule usability testing sessions - UX Research - Due: Jan 5, 2025
LOW - Document interaction patterns - Emma Davis - Due: Jan 8, 2025`,
  },
  {
    id: 6,
    name: 'Creative Workspace Design',
    thumbnail: 'https://images.unsplash.com/photo-1519217651866-847339e674d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHdvcmtzcGFjZXxlbnwxfHx8fDE3NjYxMjQyMTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    lastModified: '1w',
    owner: 'You',
    duration: '6:05',
    transcript: `00:00 - Creative workspace design overview
00:30 - Canvas and artboard organization
01:15 - Tool panel and contextual menus
02:00 - Layer management and hierarchy
02:45 - Collaboration features and real-time editing
03:30 - Version history and auto-save functionality
04:15 - Plugin ecosystem and extensibility
05:00 - Performance optimization for large files
05:45 - Cross-platform consistency`,
    summary: `Creative workspace design optimizes for professional design workflows.
Canvas organization supports multiple artboards and flexible layouts.
Real-time collaboration features enable seamless team coordination.
Version history and auto-save protect against data loss.
Plugin ecosystem allows customization and workflow extensions.`,
    mom: `Meeting Date: December 13, 2024
Attendees: Product Team, Design Team, Engineering Leads
Agenda: Review creative workspace features and technical architecture
Key Discussion Points:
- Real-time collaboration supports up to 50 concurrent users
- Performance optimizations handle files up to 500MB
- Plugin API documented with 20+ example plugins
- Cross-platform parity achieved across Web, Mac, Windows
Action Items:
- Complete performance testing with large files
- Document plugin API with examples
- Conduct beta testing with design teams
Next Meeting: January 20, 2025 at 1:00 PM`,
    actions: `HIGH PRIORITY - Complete performance testing - Engineering - Due: Dec 25, 2024
MEDIUM - Finish plugin API documentation - Dev Rel - Due: Jan 3, 2025
MEDIUM - Recruit beta testers from design community - Marketing - Due: Jan 8, 2025
LOW - Create tutorial videos for new features - Content Team - Due: Jan 15, 2025`,
  },
  {
    id: 7,
    name: 'E-commerce Platform',
    thumbnail: 'https://images.unsplash.com/photo-1605108222700-0d605d9ebafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBpbnRlcmZhY2V8ZW58MXx8fHwxNzY2MTQ0MjU2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    lastModified: '1w',
    owner: 'Alex Brown',
    duration: '6:20',
    transcript: `00:00 - E-commerce platform design presentation
00:40 - Product listing and filtering experience
01:25 - Shopping cart and checkout flow optimization
02:10 - Payment integration and security features
02:55 - User account and order management
03:40 - Product recommendation algorithm
04:25 - Mobile shopping experience
05:10 - Admin dashboard for inventory management
06:00 - Analytics and conversion tracking`,
    summary: `E-commerce platform design focuses on conversion optimization and user experience.
Product filtering and search functionality enhance product discovery.
Streamlined checkout flow reduces cart abandonment rates significantly.
Secure payment integration supports multiple payment methods globally.
Mobile shopping experience optimized for on-the-go purchases.`,
    mom: `Meeting Date: December 13, 2024
Attendees: Alex Brown (Designer), E-commerce Team, Business Stakeholders
Agenda: Review e-commerce platform design and conversion metrics
Key Discussion Points:
- Checkout flow redesign expected to reduce abandonment by 35%
- Product recommendation algorithm improves average order value
- Mobile conversion rate improved by 28% in testing
- Admin dashboard simplifies inventory management tasks
Action Items:
- Finalize checkout flow designs by Dec 24, 2024
- Integrate payment provider APIs by Dec 30, 2024
- Launch beta testing with select merchants
Next Meeting: January 17, 2025 at 2:00 PM`,
    actions: `HIGH PRIORITY - Complete checkout flow final designs - Alex Brown - Due: Dec 24, 2024
HIGH PRIORITY - Integrate Stripe and PayPal APIs - Backend Team - Due: Dec 30, 2024
MEDIUM - Set up conversion tracking analytics - Data Team - Due: Jan 2, 2025
LOW - Create merchant onboarding guide - Product Marketing - Due: Jan 10, 2025`,
  },
  {
    id: 8,
    name: 'Landing Page Screens',
    thumbnail: 'https://images.unsplash.com/photo-1678690832311-bb6e361989ca?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwZGVzaWdufGVufDF8fHx8MTc2NjE3MTQwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    lastModified: '2w',
    owner: 'You',
    duration: '6:02',
    transcript: `00:00 - Landing page design walkthrough
00:30 - Above the fold hero section strategy
01:15 - Value proposition and messaging
02:00 - Social proof and testimonials
02:45 - Feature highlights and benefits
03:30 - Call-to-action placement and testing
04:15 - Form design and lead capture
05:00 - Footer design and secondary navigation
05:45 - A/B testing results and insights`,
    summary: `Landing page design optimized for conversion and lead generation.
Hero section communicates value proposition immediately and clearly.
Social proof elements build trust through customer testimonials.
Strategic CTA placement tested and optimized for maximum conversions.
A/B testing insights inform data-driven design decisions.`,
    mom: `Meeting Date: December 6, 2024
Attendees: Marketing Team, Design Team, Growth Team
Agenda: Review landing page performance and optimization opportunities
Key Discussion Points:
- Current conversion rate at 12.5%, target is 15%
- Hero section messaging tested with 5 variations
- Form fields reduced from 8 to 5 increased completions by 40%
- Mobile responsive design covers 95% of device types
Action Items:
- Implement winning A/B test variant by Dec 22, 2024
- Optimize images for faster load times
- Set up heat mapping and session recording
Next Meeting: January 10, 2025 at 9:00 AM`,
    actions: `HIGH PRIORITY - Deploy winning A/B test variant - Developer - Due: Dec 22, 2024
MEDIUM - Optimize all images and assets - Design Team - Due: Dec 26, 2024
MEDIUM - Install Hotjar for heat mapping - Marketing - Due: Dec 28, 2024
LOW - Create landing page template library - Design Team - Due: Jan 12, 2025`,
  },
  {
    id: 9,
    name: 'Brand Guidelines 2024',
    thumbnail: 'https://images.unsplash.com/photo-1625009431843-18569fd7331b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBtb2NrdXV8ZW58MXx8fHwxNzY2MTI5MTM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    lastModified: '2w',
    owner: 'Sarah Chen',
    duration: '6:10',
    transcript: `00:00 - Brand guidelines 2024 introduction
00:35 - Logo usage and clearspace requirements
01:20 - Brand color palette and applications
02:05 - Typography system and font licensing
02:50 - Photography style and image treatment
03:35 - Tone of voice and messaging framework
04:20 - Design patterns and templates
05:05 - Print and digital specifications
05:50 - Brand evolution and future direction`,
    summary: `Brand guidelines 2024 establish comprehensive visual and verbal identity standards.
Logo usage rules ensure consistent application across all touchpoints.
Color palette and typography system create cohesive brand experience.
Photography guidelines maintain consistent visual language.
Tone of voice framework guides all brand communications.`,
    mom: `Meeting Date: December 6, 2024
Attendees: Sarah Chen (Brand Lead), Creative Team, Marketing Directors
Agenda: Present updated brand guidelines and rollout plan
Key Discussion Points:
- New brand guidelines reflect evolved company positioning
- Logo redesign maintains brand recognition while modernizing
- Comprehensive asset library includes 200+ templates
- Rollout plan spans 6 months across all touchpoints
Action Items:
- Distribute brand guidelines PDF to all teams
- Schedule brand training workshops for January
- Update website with new brand assets
Next Meeting: January 25, 2025 at 11:00 AM`,
    actions: `HIGH PRIORITY - Distribute brand guidelines to organization - Sarah Chen - Due: Dec 21, 2024
MEDIUM - Schedule brand training workshops - HR Team - Due: Jan 5, 2025
MEDIUM - Update company website with new branding - Web Team - Due: Jan 15, 2025
LOW - Create brand compliance checklist - Brand Team - Due: Jan 20, 2025`,
  },
  {
    id: 10,
    name: 'Marketing Assets',
    thumbnail: 'https://images.unsplash.com/photo-1667271361164-cc0588fa7190?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkYXNoYm9hcmQlMjBkZXNpZ258ZW58MXx8fHwxNzY2MTg4NDM0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    lastModified: '3w',
    owner: 'Mike Johnson',
    duration: '6:25',
    transcript: `00:00 - Marketing assets collection overview`,
    summary: `Marketing assets collection provides comprehensive templates for all channels.
Social media templates optimized for engagement across major platforms.
Email campaign designs follow best practices for deliverability and conversion.
Print and digital assets maintain brand consistency.
Organized asset library enables efficient campaign execution.`,
    mom: `Meeting Date: November 29, 2024
Attendees: Mike Johnson (Designer), Marketing Team, Content Team
Agenda: Review marketing asset library and usage guidelines
Key Discussion Points:
- Asset library contains 150+ ready-to-use templates
- Social media templates cover Instagram, LinkedIn, Twitter, Facebook
- Email templates tested across major email clients
- File organization system enables quick asset discovery
Action Items:
- Upload all assets to shared drive by Dec 15, 2024
- Create usage guide for marketing team
- Schedule training session for template customization
Next Meeting: January 30, 2025 at 10:00 AM`,
    actions: `MEDIUM - Upload all assets to shared drive - Mike Johnson - Due: Dec 15, 2024
MEDIUM - Create template usage guide - Content Team - Due: Dec 20, 2024
LOW - Schedule training session for marketing team - Mike Johnson - Due: Jan 10, 2025
LOW - Set up asset request workflow - Operations - Due: Jan 15, 2025`,
  },
];

export function ProjectGrid({ onProjectClick, onOpenCanvas }: ProjectGridProps) {
  const [showNewProjectModal, setShowNewProjectModal] = useState(false);

  return (
    <main className="flex-1 overflow-y-auto bg-[#0d0d0d]">
      <div className="px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <h1 className="text-[13px] text-[#999]">Recents</h1>
            <button className="flex items-center gap-1 text-xs text-[#999] hover:text-white">
              <span>Last edited</span>
              <ChevronDown className="w-3 h-3" />
            </button>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowNewProjectModal(true)}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#0d99ff] hover:bg-[#0b87e6] text-white text-xs rounded-md transition-colors"
            >
              <Plus className="w-4 h-4" />
              New
            </button>
            <button className="p-1.5 hover:bg-[#2c2c2c] rounded-md transition-colors">
              <SlidersHorizontal className="w-4 h-4 text-[#999]" />
            </button>
            <div className="flex items-center bg-[#1e1e1e] rounded-md">
              <button className="p-1.5 bg-[#2c2c2c] rounded-md transition-colors">
                <LayoutGrid className="w-4 h-4 text-white" />
              </button>
              <button className="p-1.5 hover:bg-[#2c2c2c] rounded-md transition-colors">
                <List className="w-4 h-4 text-[#999]" />
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-3">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} onClick={() => onProjectClick(project)} onOpenCanvas={onOpenCanvas} />
          ))}
        </div>
      </div>

      {showNewProjectModal && (
        <NewProjectModal onClose={() => setShowNewProjectModal(false)} />
      )}
    </main>
  );
}