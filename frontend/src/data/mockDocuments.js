export const mockDocuments = [
  {
    id: 1,
    title: "Networking Fundamentals - Chapter 4",
    pages: 32,
    status: "AI Ready",
    type: "PDF",
    uploaded: "Today",
    summary: {
      keyConcepts: [
        "VLANs divide a physical network into logical networks.",
        "Trunk ports carry multiple VLAN traffic using 802.1Q tags.",
        "OSPF uses link-state advertisements to build topology maps.",
        "NAT allows private networks to access the internet.",
      ],
      explanation:
        "This chapter explains modern networking concepts including VLAN, routing protocols, ACL filtering and NAT. The AI extracted the important ideas to help you revise faster.",
    },
    quizReady: true,
    flashcardsReady: true,
  },
  {
    id: 2,
    title: "OSPF Routing Notes",
    pages: 18,
    status: "Quiz Generated",
    type: "PDF",
    uploaded: "Yesterday",
    summary: {
      keyConcepts: [
        "OSPF is a link-state routing protocol.",
        "Areas reduce routing table size in large networks.",
        "DR/BDR election happens on multi-access networks.",
      ],
      explanation:
        "These notes cover OSPF configuration, neighbor relationships, and area design for enterprise networks.",
    },
    quizReady: true,
    flashcardsReady: false,
  },
  {
    id: 3,
    title: "Data Structures Trees",
    pages: 22,
    status: "Flashcards Ready",
    type: "PDF",
    uploaded: "3 days ago",
    summary: {
      keyConcepts: [
        "Binary trees have at most two children per node.",
        "BST property: left < root < right.",
        "Tree traversals: inorder, preorder, postorder.",
      ],
      explanation:
        "A comprehensive overview of tree data structures, balancing, and common algorithms used in computer science courses.",
    },
    quizReady: false,
    flashcardsReady: true,
  },
];

export function getDocumentById(id) {
  return mockDocuments.find((doc) => doc.id === Number(id));
}
