import type { Route } from "./+types/home";
import Board from "../welcome/welcome";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Tic Tac Toe" },
    { name: "description", content: "Building tic tac toe" },
  ];
}

export default function Home() {
  return <Board />;
}
