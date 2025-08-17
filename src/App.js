import React from "react";
import { Layout } from "antd";
import HeaderBar from "./components/HeaderBar";
import AppRoutes from "./router";

export default function App() {
  return (
    <Layout style={{ minHeight: "100vh" }}>
      <HeaderBar />
      <Layout.Content style={{ padding: 24 }}>
        <AppRoutes />
      </Layout.Content>
    </Layout>
  );
}