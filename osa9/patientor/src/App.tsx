import { useState, useEffect, createContext } from "react";
import axios from "axios";
import { BrowserRouter as Router, Route, Link, Routes } from "react-router-dom";
import { Button, Divider, Container, Typography } from "@mui/material";

import { apiBaseUrl } from "./constants";
import { Diagnosis, Patient } from "./types";

import patientService from "./services/patients";
import diagnoseService from "./services/diagnoses";
import PatientListPage from "./components/PatientListPage";
import PatientView from "./components/PatientView";

export const DiagnosisContext = createContext<Diagnosis[] | undefined>(
  undefined
);

const App = () => {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>();

  useEffect(() => {
    void axios.get<void>(`${apiBaseUrl}/ping`);

    const initialize = async () => {
      const patients = patientService.getAll();
      const diagnoses = diagnoseService.getAll();
      await Promise.all([patients, diagnoses]).then((result) => {
        setPatients(result[0]);
        setDiagnoses(result[1]);
      });
    };
    void initialize();
  }, []);

  return (
    <div className="App">
      <Router>
        <Container>
          <Typography variant="h3" style={{ marginBottom: "0.5em" }}>
            Patientor
          </Typography>
          <Button component={Link} to="/" variant="contained" color="primary">
            Home
          </Button>
          <Divider hidden />
          <Routes>
            <Route
              path="/patients/:id"
              element={
                <DiagnosisContext.Provider value={diagnoses}>
                  <PatientView />
                </DiagnosisContext.Provider>
              }
            />
            <Route
              path="/"
              element={
                <PatientListPage
                  patients={patients}
                  setPatients={setPatients}
                />
              }
            />
          </Routes>
        </Container>
      </Router>
    </div>
  );
};

export default App;
