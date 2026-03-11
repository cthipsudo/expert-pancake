import { useState } from "react";
import TextField from "@mui/material/TextField";
import { Stack, Slider, Box } from "@mui/material";
import { VolumeDown, VolumeUp } from "@mui/icons-material";
import NavBar from "./NavBar";

export default function FormDemo() {
  const [name, setName] = useState("");
  const [volume, setVolume] = useState(50);
  const updateVolume = (e, newValue) => {
    setVolume(newValue);
  };
  const updateName = (e) => {
    setName(e.target.value);
  };
  return (
    <Box sx={{ border: "solid 2px blue", p: 2 }}>
      <NavBar />
      <h1>Name is {name}</h1>
      <TextField
        id="filled-basic"
        label="Dog Name"
        variant="filled"
        placeholder="Benny"
        value={name}
        onChange={updateName}
      />
      <h2>Volume is {volume}%</h2>
      <Stack spacing={2} direction="row" sx={{ alignItems: "center", mb: 1 }}>
        <VolumeDown />
        <Slider aria-label="Volume" value={volume} onChange={updateVolume} />
        <VolumeUp />
      </Stack>
    </Box>
  );
}
