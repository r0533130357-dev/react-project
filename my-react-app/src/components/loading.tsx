import * as React from "react";
import LinearProgress from "@mui/material/LinearProgress";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";

function LinearProgressWithLabel({ value }: { value: number }) {
  return (
    <Box sx={{ display: "flex", alignItems: "center", width: "100%",  mt: 8,mb:8 }}>
      <Box sx={{ width: "100%", mr: 2 }}>
        <LinearProgress
          variant="determinate"
          value={value}
          sx={{
            height: 7,        // 🔽 יותר נמוך
            borderRadius: 5,  // ✨ עיגול עדין
          }}
        />
      </Box>
      <Box sx={{ minWidth: 40 }}>
        <Typography variant="body2" color="text.secondary">
          {`${Math.round(value)}%`}
        </Typography>
      </Box>
    </Box>
  );
}

export default function LinearWithValueLabel() {
  const [progress, setProgress] = React.useState(10);

  React.useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 10 : prev + 10));
    }, 800);
    return () => clearInterval(timer);
  }, []);

  return (
    <Box sx={{ width: "80%", mx: "auto" }}> {/* ⬅️ יותר רחב */}
      <LinearProgressWithLabel value={progress} />
    </Box>
  );
}
