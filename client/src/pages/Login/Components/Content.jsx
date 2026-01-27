import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
// import AutoFixHighRoundedIcon from '@mui/icons-material/AutoFixHighRounded';
// import ConstructionRoundedIcon from '@mui/icons-material/ConstructionRounded';
// import SettingsSuggestRoundedIcon from '@mui/icons-material/SettingsSuggestRounded';
// import ThumbUpAltRoundedIcon from '@mui/icons-material/ThumbUpAltRounded';
// import { SitemarkIcon } from './CustomIcons';

const items = [
  {
    // icon: <SettingsSuggestRoundedIcon sx={{ color: 'text.secondary' }} />,
    title: '⚡ Real-time Performance',
    description:
      'Experience lightning-fast messaging with real-time updates that keep conversations smooth, responsive, and delay-free.',
  },
  {
    // icon: <ConstructionRoundedIcon sx={{ color: 'text.secondary' }} />,
    title: '🔒 Secure & Reliable',
    description:
      'Your chats are protected with strong security and reliable infrastructure, ensuring privacy and stability you can trust.',
  },
  {
    // icon: <ThumbUpAltRoundedIcon sx={{ color: 'text.secondary' }} />,
    title: '🎨 Intuitive User Experience',
    description:
      'Enjoy a clean, modern interface designed for simplicity—easy navigation, minimal distractions, and a seamless chat flow.',
  },
  {
    // icon: <AutoFixHighRoundedIcon sx={{ color: 'text.secondary' }} />,
    title: '🚀 Smart & Scalable Features',
    description:
      'From message status and typing indicators to future-ready enhancements, the app grows with your needs and scales effortlessly.',
  },
];

export default function Content() {
  return (
    <Stack
      sx={{ flexDirection: 'column', alignSelf: 'center', gap: 4, maxWidth: 450 }}
    >
      <Box sx={{ display: { xs: 'none', md: 'flex' } }}>
        {/* <SitemarkIcon /> */}
      </Box>
      {items.map((item, index) => (
        <Stack key={index} direction="row" sx={{ gap: 2 }}>
          {item.icon}
          <div>
            <Typography gutterBottom sx={{ fontWeight: 'bold',  }}>
              {item.title}
            </Typography>
            <Typography variant="body2" sx={{ color: 'text.secondary' }}>
              {item.description}
            </Typography>
          </div>
        </Stack>
      ))}
    </Stack>
  );
}