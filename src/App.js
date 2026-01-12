
import Page1 from "./components/Page1/Page1";






const App = () => {
  const users = [
    {
      img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop",
      intro: "",
      tag: "satisfied",
    },
    {
      img: "https://plus.unsplash.com/premium_photo-1661757403301-ae68e1f1b827?q=80&w=435&auto=format&fit=crop",
      intro: "",
      tag: "Visit",
    },
    {
      img: "https://images.unsplash.com/photo-1635766854898-ad3766e5f5e2?q=80&w=1572&auto=format&fit=crop",
      intro: "",
      tag: "Learn about",
    },
  ];

  return <Page1 users={users} />;
};

export default App;