import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import AlarmIcon from "@mui/icons-material/Alarm";
import "./App.css";
import RatingDemo from "./RatingDemo";
import FormDemo from "./FormDemo";

function App() {
  return (
    <>
      <Button variant="contained">Contained</Button>
      <Button variant="text">Contained</Button>
      <Button variant="outlined">Contained</Button>
      <Button color="success" variant="outlined">
        Contained
      </Button>
      <Button color="secondary" size="small" variant="outlined">
        Contained
      </Button>
      <IconButton color="secondary" aria-label="add an alarm">
        <AlarmIcon />
      </IconButton>
      <RatingDemo />
      <FormDemo />
    </>
  );
}

export default App;
