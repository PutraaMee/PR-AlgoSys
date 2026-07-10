import { homeData } from "./home.js";
import { arrayData } from "./array.js";
import { linkedListData } from "./linked-list.js";
import { stackData } from "./stack.js";
import { queueData } from "./queue.js";
import { hashTableData } from "./hash-table.js";
import { binaryTreeData } from "./binary-tree.js";
import { graphData } from "./graph.js";
import { complianceData } from "./compliance.js"; // <-- Import file baru

export const ModulesRegistry = {
  home: homeData,
  array: arrayData,
  "linked-list": linkedListData,
  stack: stackData,
  queue: queueData,
  "hash-table": hashTableData,
  "binary-tree": binaryTreeData,
  graph: graphData,
  compliance: complianceData, // <-- Daftarkan ke sistem
};

export const NavigationStructure = {
  home: [{ id: "home", name: "Beranda", icon: "home", disabled: false }],
  linear: [
    { id: "array", name: "Array Engine", icon: "data_array", disabled: false },
    { id: "linked-list", name: "Linked List", icon: "link", disabled: false },
    { id: "stack", name: "Stack Engine", icon: "layers", disabled: false },
    { id: "queue", name: "Queue Engine", icon: "sort", disabled: false },
  ],
  nonlinear: [
    { id: "hash-table", name: "Hash Table", icon: "tag", disabled: false },
    {
      id: "binary-tree",
      name: "Binary Tree",
      icon: "account_tree",
      disabled: false,
    },
    { id: "graph", name: "Graph Engine", icon: "hub", disabled: false },
  ],
  system: [
    // UBAH disabled MENJADI false 👇
    {
      id: "compliance",
      name: "Compliance & Specs",
      icon: "badge",
      disabled: false,
    },
  ],
};
