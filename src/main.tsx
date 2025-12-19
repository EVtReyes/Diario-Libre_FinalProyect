import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Login } from "./assets/COMPONENTS/authentication/Login";
import { NewsList } from "./assets/COMPONENTS/News/TS/NewsList";
import { Menuadmin } from "./assets/COMPONENTS/Admin/TS/MenuAdmin";
import { Category } from "./assets/COMPONENTS/Category/Category";
import { Countries } from "./assets/COMPONENTS/Country/Countries";
import { Reporters } from "./assets/COMPONENTS/Reporters/Reporter";
import { News } from "./assets/COMPONENTS/News/TS/News";
import { DashboardAntCharts } from "./assets/COMPONENTS/Admin/TS/Dashboard";
import { Register } from "./assets/COMPONENTS/authentication/register";
import { NewsDetails } from "./assets/COMPONENTS/News/TS/NewsDetail";
import { ReporterNews } from "./assets/COMPONENTS/News/TS/ReporterNews";
import { NewsByReporter } from "./assets/COMPONENTS/News/TS/NewsByReporter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
const client = new QueryClient({
  defaultOptions: { queries: { staleTime: 1000 * 60 * 5 } },
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={client}>
      <BrowserRouter>
        <Routes>
          <Route path="/" index={true} element={<NewsList />} />
          \
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
          <Route path="details/:id" element={<NewsDetails />} />
          <Route path="Reporter-news/:id" element={<ReporterNews />} />
          <Route path="Reporter-newslist/:id" element={<NewsByReporter />} />
          <Route path="/admin" element={<Menuadmin />}>
            <Route path="categoria" element={<Category />} />
            <Route path="pais" element={<Countries />} />
            <Route path="reportero" element={<Reporters />} />
            <Route path="news-control" element={<News />} />
            <Route path="dashboard" element={<DashboardAntCharts />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
);
