import React from 'react';
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Container,
  Typography,
  Grid,
  Card,
  CardContent,
  Chip,
  Box,
  List,
  ListItem,
  ListItemIcon,
  ListItemText
} from '@mui/material';
import {
  Memory,
  Work,
  School,
  EmojiEvents,
  WorkspacePremium,
  ArrowRight,
  Terminal,
  Hardware
} from '@mui/icons-material';

// --- THEME SETUP ---
const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#00e5ff' }, // Cyberpunk Cyan
    secondary: { main: '#76ff03' }, // Neon Green
    background: { default: '#050a14', paper: '#0f172a' },
    text: { primary: '#f8fafc', secondary: '#94a3b8' },
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h1: { fontSize: '3rem', fontWeight: 800, color: '#00e5ff', letterSpacing: '0.05em' },
    h2: { fontSize: '2rem', fontWeight: 700, color: '#f8fafc', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '12px' },
    h3: { fontSize: '1.25rem', fontWeight: 700, color: '#00e5ff' },
    body1: { fontSize: '1.05rem', lineHeight: 1.8, color: '#cbd5e1' },
    body2: { color: '#94a3b8', lineHeight: 1.6 },
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(145deg, #0f172a 0%, #1e293b 100%)',
          border: '1px solid #334155',
          boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
          transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
          '&:hover': {
            transform: 'translateY(-5px)',
            boxShadow: '0 8px 30px rgba(0, 229, 255, 0.15)',
            borderColor: '#00e5ff',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: { borderRadius: '6px', fontWeight: 600, letterSpacing: '0.05em' }
      }
    }
  },
});

// --- DATA ---
const ABOUT_TEXT = "I am Sudharson P V, a B.E. Electronics Engineering (VLSI Design & Technology) student at K.S.Rangasamy College of Technology. My academic and technical interests focus on RTL Design, Logic Synthesis, Static Timing Analysis (STA), FPGA Development, Digital IC Design, and Physical Design fundamentals. I have gained practical experience through FPGA implementation projects, protocol design, RTL development, synthesis flows, timing analysis studies, semiconductor workshops, and industry-oriented VLSI training programs. My goal is to build a career in the semiconductor industry as an RTL Design Engineer, Physical Design Engineer, ASIC Engineer, or Verification Engineer while contributing to next-generation chip design technologies.";

const EDUCATION = [
  {
    degree: 'B.E. Electronics Engineering (VLSI Design & Technology)',
    inst: 'K.S.Rangasamy College of Technology',
    year: '2024 – 2028',
    score: 'CGPA: 7.79 / 10'
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    inst: 'Holy Cross Matriculation Higher Secondary School',
    year: '',
    score: '61%'
  },
  {
    degree: 'Secondary School Leaving Certificate (SSLC)',
    inst: 'Holy Cross Matriculation Higher Secondary School',
    year: '',
    score: '60%'
  }
];

const SKILLS = {
  "Programming Languages": ["C Programming", "Verilog HDL"],
  "VLSI Design & FPGA": ["RTL Design", "Logic Synthesis", "Static Timing Analysis (STA)", "Physical Design Fundamentals", "FPGA Design", "PYNQ-Z2 FPGA", "SPI Protocol", "I2C Protocol"],
  "Operating Systems": ["Linux", "Windows", "WSL"]
};

const EDA_TOOLS = [
  "Cadence Innovus (Place & Route)",
  "Cadence Genus (Synthesis)",
  "Synopsys Design Compiler",
  "Synopsys VCS",
  "Synopsys Verdi",
  "Xilinx Vivado",
  "PYNQ Framework"
];

const INTERNSHIPS = [
  {
    role: "RTL Synthesis & STA Intern",
    company: "VLSI Mentors",
    duration: "December 2025 – January 2026",
    bullets: [
      "Completed internship training on RTL Synthesis and Static Timing Analysis",
      "Worked on I2C protocol RTL design and synthesis flow",
      "Generated gate-level netlists",
      "Analyzed synthesis reports",
      "Studied timing constraints and timing reports",
      "Learned industry-standard digital implementation flow",
      "Gained exposure to professional VLSI design methodologies"
    ]
  },
  {
    role: "Embedded System Developer Virtual Intern",
    company: "Microchip Technology | AICTE EduSkills",
    duration: "April 2025 – June 2025",
    bullets: [
      "Completed a 10-week virtual internship",
      "Learned embedded system fundamentals",
      "Studied hardware-software interfacing",
      "Explored embedded application development",
      "Gained understanding of real-time embedded system design"
    ]
  }
];

const PROJECTS = [
  {
    title: "SPI-Controlled 8×8 LED Matrix Controller",
    tech: ["Verilog HDL", "Vivado", "Basys-3 FPGA"],
    description: "Implemented an SPI slave controller and display-driver FSM in Verilog and deployed the design on Basys-3 FPGA with real-time pattern rendering at 60 FPS.",
    highlights: [
      "SPI Slave Controller Design",
      "Display Driver FSM",
      "ModelSim Verification",
      "FPGA Hardware Validation",
      "Zero SPI Decode Errors across CPOL/CPHA modes"
    ]
  },
  {
    title: "I2C Protocol RTL Design & Verification",
    tech: ["SystemVerilog", "Synopsys VCS", "Synopsys Verdi", "Cadence Genus"],
    description: "Designed a full-duplex I2C Master/Slave controller supporting Standard Mode (100 kHz) and Fast Mode (400 kHz).",
    highlights: [
      "SystemVerilog RTL Design",
      "Self-Checking Testbench",
      "98% Code Coverage",
      "Synopsys Verdi Debug Flow",
      "Synthesized using Cadence Genus",
      "Achieved timing closure at 50 MHz"
    ]
  },
  {
    title: "Hardware-Accelerated CNN on PYNQ-Z2 FPGA",
    tech: ["Vivado HLS", "PYNQ-Z2", "Verilog", "Python"],
    description: "Designed a pipelined CNN inference accelerator targeting the Zynq-7020 SoC platform.",
    highlights: [
      "FPGA-Based CNN Acceleration",
      "AXI4-Lite Interface",
      "3.2× Throughput Improvement",
      "97.1% MNIST Hardware Accuracy",
      "DSP Optimization",
      "Timing Closure at 100 MHz"
    ]
  }
];

const ACHIEVEMENTS = [
  {
    title: "Bharat AI-SoC Student Challenge",
    date: "December 2023",
    desc: "Selected among the Top 50 teams nationally out of more than 1,200 participating teams. Designed an AI inference SoC architecture incorporating:",
    bullets: [
      "Dedicated MAC Array",
      "On-Chip SRAM Architecture",
      "Edge AI Processing Concepts",
      "Hardware Acceleration Techniques"
    ]
  }
];

const CERTIFICATIONS = [
  { name: "Physical Design with STA", issuer: "NPTEL", score: "Score: 53%" },
  { name: "Digital Application Fundamentals (STEM)", issuer: "FutureSkills Prime / NASSCOM", score: "Gold Category Certification" },
  { name: "Digital India RISC-V Symposium 2025", issuer: "IIT Madras Research Park", score: "Participation in semiconductor ecosystem and RISC-V architecture symposium focused on next-generation processor technologies." }
];

const WORKSHOPS = [
  "Digital India RISC-V Symposium 2025 - IIT Madras Research Park",
  "VLSI Test Workshop - PSG College of Technology",
  "Artificial Intelligence & Machine Learning Workshop"
];

// --- COMPONENTS ---
const TimelineCard = ({ title, subtitle, info1, info2, icon }: any) => (
  <Box sx={{ display: 'flex', mb: 4 }}>
    <Box sx={{ mr: 3, mt: 1 }}>
      <Box sx={{ width: 48, height: 48, borderRadius: '50%', backgroundColor: '#0f172a', border: '2px solid #00e5ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#00e5ff', boxShadow: '0 0 10px rgba(0,229,255,0.3)' }}>
        {icon}
      </Box>
    </Box>
    <Card sx={{ flex: 1, borderLeft: '4px solid #00e5ff' }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" flexWrap="wrap" mb={1} alignItems="flex-start">
          <Typography variant="h3" sx={{ mr: 2 }}>{title}</Typography>
          {info2 && <Chip label={info2} color="primary" variant="outlined" size="small" sx={{ mt: { xs: 1, sm: 0 } }} />}
        </Box>
        <Typography variant="subtitle1" color="secondary" gutterBottom sx={{ fontWeight: 600 }}>{subtitle}</Typography>
        {info1 && <Typography variant="body2" color="textSecondary">{info1}</Typography>}
      </CardContent>
    </Card>
  </Box>
);

// --- MAIN APP ---
export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Container maxWidth="lg" sx={{ py: 8 }}>
        
        {/* HERO / ABOUT SECTION */}
        <Box textAlign="center" mb={10}>
          <Typography variant="h1" gutterBottom>SUDHARSON P V</Typography>
          <Typography variant="h5" color="secondary" gutterBottom sx={{ fontWeight: 600, letterSpacing: '0.1em' }}>
            VLSI DESIGN & TECHNOLOGY
          </Typography>
          <Typography variant="body1" maxWidth="900px" mx="auto" mt={4} textAlign="justify">
            {ABOUT_TEXT}
          </Typography>
        </Box>

        {/* EDUCATION */}
        <Box mb={10}>
          <Typography variant="h2"><School color="primary" fontSize="large" /> Education</Typography>
          {EDUCATION.map((edu, idx) => (
            <TimelineCard 
              key={idx} 
              title={edu.degree} 
              subtitle={edu.inst} 
              info1={edu.year} 
              info2={edu.score} 
              icon={<School />} 
            />
          ))}
        </Box>

        {/* SKILLS & EDA TOOLS */}
        <Box mb={10}>
          <Typography variant="h2"><Memory color="primary" fontSize="large" /> Technical Expertise</Typography>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Card sx={{ height: '100%', borderTop: '4px solid #00e5ff' }}>
                <CardContent>
                  <Typography variant="h3" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Terminal fontSize="small"/> Technical Skills</Typography>
                  {Object.entries(SKILLS).map(([category, skills]) => (
                    <Box key={category} mb={3} mt={2}>
                      <Typography variant="subtitle2" color="secondary" gutterBottom>{category}</Typography>
                      <Box display="flex" flexWrap="wrap" gap={1}>
                        {skills.map(s => <Chip key={s} label={s} size="small" sx={{ backgroundColor: 'rgba(0, 229, 255, 0.1)', color: '#00e5ff', border: '1px solid #00e5ff' }} />)}
                      </Box>
                    </Box>
                  ))}
                </CardContent>
              </Card>
            </Grid>
            <Grid item xs={12} md={6}>
              <Card sx={{ height: '100%', borderTop: '4px solid #76ff03' }}>
                <CardContent>
                  <Typography variant="h3" gutterBottom sx={{ display: 'flex', alignItems: 'center', gap: 1 }}><Hardware fontSize="small"/> EDA Tools</Typography>
                  <Box display="flex" flexWrap="wrap" gap={1.5} mt={3}>
                    {EDA_TOOLS.map(tool => (
                      <Chip key={tool} label={tool} sx={{ backgroundColor: 'rgba(118, 255, 3, 0.1)', color: '#76ff03', border: '1px solid #76ff03', p: 1 }} />
                    ))}
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Box>

        {/* INTERNSHIP EXPERIENCE */}
        <Box mb={10}>
          <Typography variant="h2"><Work color="primary" fontSize="large" /> Internship Experience</Typography>
          <Grid container spacing={4}>
            {INTERNSHIPS.map((intern, idx) => (
              <Grid item xs={12} key={idx}>
                <Card sx={{ borderLeft: '4px solid #00e5ff' }}>
                  <CardContent>
                    <Box display="flex" justifyContent="space-between" flexWrap="wrap" mb={2}>
                      <Box>
                        <Typography variant="h3">{intern.role}</Typography>
                        <Typography variant="subtitle1" color="secondary" sx={{ fontWeight: 600 }}>{intern.company}</Typography>
                      </Box>
                      <Chip label={intern.duration} color="primary" variant="outlined" />
                    </Box>
                    <List dense>
                      {intern.bullets.map((b, i) => (
                        <ListItem key={i} sx={{ px: 0, py: 0.5, alignItems: 'flex-start' }}>
                          <ListItemIcon sx={{ minWidth: 28, mt: 0.5 }}><ArrowRight color="primary" fontSize="small" /></ListItemIcon>
                          <ListItemText primary={b} primaryTypographyProps={{ color: '#cbd5e1' }} />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* FEATURED PROJECTS */}
        <Box mb={10}>
          <Typography variant="h2"><Memory color="primary" fontSize="large" /> Featured Projects</Typography>
          <Grid container spacing={4}>
            {PROJECTS.map((proj, idx) => (
              <Grid item xs={12} md={4} key={idx}>
                <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', borderTop: '4px solid #00e5ff' }}>
                  <CardContent sx={{ flexGrow: 1 }}>
                    <Typography variant="h3" gutterBottom>{proj.title}</Typography>
                    <Box display="flex" flexWrap="wrap" gap={0.5} mb={2}>
                      {proj.tech.map(t => <Chip key={t} label={t} size="small" variant="outlined" sx={{ color: '#94a3b8', borderColor: '#334155' }} />)}
                    </Box>
                    <Typography variant="body2" paragraph>{proj.description}</Typography>
                    <Typography variant="subtitle2" color="secondary" gutterBottom>Highlights:</Typography>
                    <List dense sx={{ p: 0 }}>
                      {proj.highlights.map((h, i) => (
                        <ListItem key={i} sx={{ px: 0, py: 0 }}>
                          <ListItemIcon sx={{ minWidth: 24 }}><ArrowRight color="secondary" fontSize="small" /></ListItemIcon>
                          <ListItemText primary={h} primaryTypographyProps={{ fontSize: '0.85rem', color: '#cbd5e1' }} />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        {/* ACHIEVEMENTS & CERTIFICATIONS */}
        <Box mb={10}>
          <Grid container spacing={4}>
            <Grid item xs={12} md={6}>
              <Typography variant="h2"><EmojiEvents color="primary" fontSize="large" /> Achievements</Typography>
              {ACHIEVEMENTS.map((ach, idx) => (
                <Card key={idx} sx={{ height: '100%', borderTop: '4px solid #76ff03' }}>
                  <CardContent>
                    <Box display="flex" justifyContent="space-between" mb={1}>
                      <Typography variant="h3">{ach.title}</Typography>
                      <Chip label={ach.date} size="small" variant="outlined" color="secondary" />
                    </Box>
                    <Typography variant="body2" paragraph>{ach.desc}</Typography>
                    <List dense sx={{ p: 0 }}>
                      {ach.bullets.map((b, i) => (
                        <ListItem key={i} sx={{ px: 0, py: 0 }}>
                          <ListItemIcon sx={{ minWidth: 24 }}><ArrowRight color="secondary" fontSize="small" /></ListItemIcon>
                          <ListItemText primary={b} primaryTypographyProps={{ fontSize: '0.9rem', color: '#cbd5e1' }} />
                        </ListItem>
                      ))}
                    </List>
                  </CardContent>
                </Card>
              ))}
            </Grid>
            
            <Grid item xs={12} md={6}>
              <Typography variant="h2"><WorkspacePremium color="primary" fontSize="large" /> Certifications</Typography>
              <Grid container spacing={2}>
                {CERTIFICATIONS.map((cert, idx) => (
                  <Grid item xs={12} key={idx}>
                    <Card sx={{ borderLeft: '4px solid #00e5ff' }}>
                      <CardContent sx={{ py: 1.5, '&:last-child': { pb: 1.5 } }}>
                        <Typography variant="h3" fontSize="1.1rem" gutterBottom>{cert.name}</Typography>
                        <Box display="flex" justifyContent="space-between" alignItems="center" flexWrap="wrap">
                          <Typography variant="body2" color="secondary">{cert.issuer}</Typography>
                          <Typography variant="caption" sx={{ color: '#00e5ff', backgroundColor: 'rgba(0, 229, 255, 0.1)', px: 1, py: 0.5, borderRadius: '4px' }}>{cert.score}</Typography>
                        </Box>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Box>

        {/* WORKSHOPS */}
        <Box mb={6}>
          <Typography variant="h2"><Hardware color="primary" fontSize="large" /> Workshops & Technical Events</Typography>
          <Card sx={{ border: '1px solid #334155' }}>
            <CardContent>
              <List dense>
                {WORKSHOPS.map((workshop, idx) => (
                  <ListItem key={idx}>
                    <ListItemIcon><Memory color="secondary" /></ListItemIcon>
                    <ListItemText primary={workshop} primaryTypographyProps={{ color: '#f8fafc', fontSize: '1.05rem' }} />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Box>

      </Container>
    </ThemeProvider>
  );
}