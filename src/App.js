import './App.css';
import { BrowserRouter } from "react-router-dom";
import RoomAllotmentContainer from './containers/room_allotment_container/Room_allotment_container';



function App() {
  return (
    <BrowserRouter>
      <div className="whole_container">
        <div className="header"></div>

        <aside></aside>

        <div className="main_content">
          <RoomAllotmentContainer />
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
