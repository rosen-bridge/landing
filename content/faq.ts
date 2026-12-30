export const faq = [
  {
    question: "What is Rosen Bridge?",
    answer: "An open-source protocol for cross-chain asset transfers that uses Ergo as its hub. Watchers report bridge events and Guards verify and execute them.",
  },
  {
    question: "What is an rToken?",
    answer: "The representative token you receive on Ergo for an asset locked on another chain, such as rBTC for BTC.",
  },
  {
    question: "Does Rosen need smart contracts on other chains?",
    answer: "No. Consensus happens on Ergo, so a connected chain only needs to support multisignature or threshold signature transactions.",
  },
  {
    question: "What if a Watcher reports something false?",
    answer: "Guards do not rely on Watchers for safety. Each Guard verifies the event itself before signing anything.",
  },
  {
    question: "What does a transfer cost?",
    answer: "Each transfer pays a bridge fee and a network fee. The app shows both, along with the minimum amount, before you submit.",
  },
  {
    question: "How long does a transfer take?",
    answer: "It depends mostly on the chains involved, because Watchers and Guards wait for enough confirmations before they act.",
  },
  {
    question: "Can I follow my transfer?",
    answer: "Yes. The Events page in the app lists bridge events and their current status.",
  },
  {
    question: "Who can become a Watcher?",
    answer: "Anyone who runs the Watcher app and locks enough RSN and ERG as collateral.",
  },
];
