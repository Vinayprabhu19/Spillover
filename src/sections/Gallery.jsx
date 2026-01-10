import { useState, useMemo } from "react";
import {
  Grid,
  Dialog,
  DialogContent,
  IconButton,
  Box,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Typography,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import Header from "../components/Header";

/* 🔹 Auto-import from folders */
const images151 = import.meta.glob(
  "/src/assets/151/*.{png,jpg,jpeg,webp}",
  { eager: true, as: "url" }
);

const imagesArtRares = import.meta.glob(
  "/src/assets/Art Rares/*.{png,jpg,jpeg,webp}",
  { eager: true, as: "url" }
);

const imagesSAR = import.meta.glob(
  "/src/assets/SAR/*.{png,jpg,jpeg,webp}",
  { eager: true, as: "url" }
);

export default function Gallery() {
  const [open, setOpen] = useState(false);
  const [activeImg, setActiveImg] = useState(null);

  const data = useMemo(
    () => [
      { title: "151", images: Object.values(images151) },
      { title: "Art Rares", images: Object.values(imagesArtRares) },
      { title: "Secret Art Rares - Promos - Etc", images: Object.values(imagesSAR) },
    ],
    []
  );

  return (
    <div>
      <Header />

      {/* PAGE TITLE */}
      <Typography
        variant="h4"
        align="center"
        sx={{ mt: 3, mb: 3, fontWeight: 700, color: "#fff" }}
      >
        151
      </Typography>

      <Box sx={{ px: 2, maxWidth: 1200, mx: "auto" }}>
        {data.map((section, idx) => (
          <Accordion
            key={idx}
            defaultExpanded={idx === 0}
            sx={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 2,
              mb: 2,
              color: "#fff",
            }}
          >
            <AccordionSummary
              expandIcon={<ExpandMoreIcon sx={{ color: "#fff" }} />}
            >
              <Typography sx={{ fontWeight: 600 }}>
                {section.title} ({section.images.length})
              </Typography>
            </AccordionSummary>

            <AccordionDetails>
              <Grid container spacing={3} justifyContent="center">
                {section.images.map((img, i) => (
                  <Grid item xs={6} md={3} key={i}>
                    <Box
                      onClick={() => {
                        setActiveImg(img);
                        setOpen(true);
                      }}
                      sx={{
                        cursor: "pointer",
                        borderRadius: 2,
                        boxShadow: "0 6px 20px rgba(0,0,0,0.25)",
                        transition: "transform 0.25s ease",
                        "&:hover": {
                          transform: "translateY(-4px)",
                        },
                      }}
                    >
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          py: 3,
                        }}
                      >
                        <Box
                          component="img"
                          src={img}
                          alt={section.title}
                          sx={{
                            width: { xs: 180, sm: 240 },
                            height: "auto",
                            display: "block",
                          }}
                        />
                      </Box>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>

      {/* LIGHTBOX */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="md">
        <IconButton
          onClick={() => setOpen(false)}
          sx={{
            position: "absolute",
            top: 8,
            right: 8,
            zIndex: 10,
            color: "#fff",
          }}
        >
          <CloseIcon />
        </IconButton>

        <DialogContent sx={{ p: 0, background: "#000" }}>
          {activeImg && (
            <img
              src={activeImg}
              alt=""
              style={{
                width: "100%",
                height: "auto",
                display: "block",
              }}
            />
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
