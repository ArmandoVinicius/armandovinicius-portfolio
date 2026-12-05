import maratona1 from '../assets/maratona/maratona1.jpg';
import maratona2 from '../assets/maratona/maratona2.jpg';
import maratona3 from '../assets/maratona/maratona3.jpg';
import maratona4 from '../assets/maratona/maratona4.jpg';
import maratona5 from '../assets/maratona/maratona5.jpg';

export const AWARDS = [
  {
    id: 'sbc-national-2026',
    iconType: 'trophy',
    iconColorClass: 'text-gruvbox-orange',
    titleKey: 'awardFourTitle',
    subtitleKey: 'awardFourSubtitle',
    descKey: 'awardFourDesc',
    badgeKey: 'awardFourBadge',
    badgeColor: 'text-gruvbox-orange bg-gruvbox-orange/15 border-gruvbox-orange/30',
  },
  {
    id: 'sbc-subregional-2026',
    iconType: 'medal',
    iconColorClass: 'text-gruvbox-yellow',
    titleKey: 'awardFiveTitle',
    subtitleKey: 'awardFiveSubtitle',
    descKey: 'awardFiveDesc',
    badgeKey: 'awardFiveBadge',
    badgeColor: 'text-gruvbox-yellow bg-gruvbox-yellow/15 border-gruvbox-yellow/30',
  },
  {
    id: 'ceara-marathon-2026',
    iconType: 'medal',
    iconColorClass: 'text-gruvbox-yellow',
    titleKey: 'awardThreeTitle',
    subtitleKey: 'awardThreeSubtitle',
    descKey: 'awardThreeDesc',
    badgeKey: 'awardThreeBadge',
    badgeColor: 'text-gruvbox-yellow bg-gruvbox-yellow/15 border-gruvbox-yellow/30',
  },
  {
    id: 'sbc-national-2025',
    iconType: 'trophy',
    iconColorClass: 'text-gruvbox-orange',
    titleKey: 'awardOneTitle',
    subtitleKey: 'awardOneSubtitle',
    descKey: 'awardOneDesc',
    badgeKey: 'awardOneBadge',
    badgeColor: 'text-gruvbox-orange bg-gruvbox-orange/15 border-gruvbox-orange/30',
  },
  {
    id: 'sbc-subregional-2025',
    iconType: 'medal',
    iconColorClass: 'text-gruvbox-yellow',
    titleKey: 'awardTwoTitle',
    subtitleKey: 'awardTwoSubtitle',
    descKey: 'awardTwoDesc',
    badgeKey: 'awardTwoBadge',
    badgeColor: 'text-gruvbox-yellow bg-gruvbox-yellow/15 border-gruvbox-yellow/30',
  },
];

export const GALLERY_PHOTOS = [
  {
    id: 'maratona-sbc-2026',
    src: maratona4,
    altKey: 'photoAltFour',
    captionKey: 'photoCaptionFour',
    objectPositionClass: 'object-center',
  },
  {
    id: 'subregional-quixada-2026',
    src: maratona5,
    altKey: 'photoAltFive',
    captionKey: 'photoCaptionFive',
    objectPositionClass: 'object-bottom',
  },
  {
    id: 'maratona-cearense-2026',
    src: maratona3,
    altKey: 'photoAltThree',
    captionKey: 'photoCaptionThree',
    objectPositionClass: 'object-center',
  },
  {
    id: 'maratona-sbc-2025',
    src: maratona1,
    altKey: 'photoAltOne',
    captionKey: 'photoCaptionOne',
    objectPositionClass: 'object-center',
  },
  {
    id: 'subregional-quixada-2025',
    src: maratona2,
    altKey: 'photoAltTwo',
    captionKey: 'photoCaptionTwo',
    objectPositionClass: 'object-center',
  },
];
