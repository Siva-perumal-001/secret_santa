import { db } from "../firebase/config";
import { doc, setDoc } from "firebase/firestore";

const users = [
  { uid: "N964zJ3i6DUh2H3k4gFtkFkbae72", name: "Siva" },
  { uid: "ntHfNzYyfGgj78hqK7zJAPrJWjb2", name: "Ajai" },
  { uid: "Drk8POYYRyMYFUMSKAj1Xzt39nZ2", name: "Varshini" },
  { uid: "Ws1IUyAL4FRr5Qbf9mxJW9C64VI3", name: "Karthi" },
  { uid: "hYqyrlUyVwcnX5DSu5FVicMs49Y2", name: "Sheerin" },
  { uid: "UkpfD9Xrctfll5lnshjGvcYNblf2", name: "Subha" },
  { uid: "JD7eochuP9MsTsQdaucD1dEnWp72", name: "praveen" },
  { uid: "n81dz2eHdNYolPqDywsQVIemQiJ3", name: "Naseema" }
];

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

export default function Admin() {
  const generatePairs = async () => {
    let names;
    do {
      names = shuffle(users.map(u => u.name));
    } while (names.some((n, i) => n === users[i].name));

    for (let i = 0; i < users.length; i++) {
      await setDoc(doc(db, "assignments", users[i].uid), {
        partner: names[i],
        revealed: false
      });
    }

    alert("✅ Secret Santa pairs generated successfully!");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <button
        onClick={generatePairs}
        className="px-6 py-3 bg-red-600 rounded-xl font-bold"
      >
        Generate Secret Santa Pairs
      </button>
    </div>
  );
}
