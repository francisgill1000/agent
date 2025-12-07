"use client";

import CoordindatesCreate from "@/components/Coordindates/Create";


let PAGE_TITLE = "Todos";
let ENDPOINT = "todos";

export default function Todos() {
  return <CoordindatesCreate options={{ page_title: PAGE_TITLE, endpoint: ENDPOINT }} />
}

