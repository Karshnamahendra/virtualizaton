import { useEffect, useState } from "react";
import { faker } from "@faker-js/faker";

const itemHeight = 70;
const windowHeight = 500;//visisble containers fixed height
const overscan = 5;//extra items render 

type User = {
  id: number;
  name: string;
  email: string;
};

type VirtualizedListProps = {
  numberOfItems: number;
};

export default function VirtualizedList({
  numberOfItems,
}: VirtualizedListProps) {
  const [scrollTop, setScrollTop] = useState(0);
  const [users, setUsers] = useState<User[]>([]);//store fake users

  useEffect(() => {
    const fakeUsers: User[] = [];

    for (let i = 0; i < numberOfItems; i++) {
      fakeUsers.push({
        id: i,
        name: faker.person.fullName(),
        email: faker.internet.email(),
      });
    }

    setUsers(fakeUsers);
  }, [numberOfItems]);

  //screen per kaun sa item visible hona (1)
  const startIndex = Math.max(
    0,
    Math.floor(scrollTop / itemHeight) - overscan
  );

  // Visible items no.
  const visibleItemsCount =
    Math.ceil(windowHeight / itemHeight) + overscan * 2;

  //ending of items
  const endIndex = Math.min(
    numberOfItems,
    startIndex + visibleItemsCount//kaha tak dhikkhega
  );

  const visibleItems = [];

  for (let i = startIndex; i < endIndex; i++) {
    visibleItems.push(
      <ListItem key={users[i]?.id} user={users[i]} index={i} />
    );
  }

  return (
    <div
      style={{
        height: `${windowHeight}px`,
        overflowY: "scroll",
        border: "2px solid black",
      }}
      onScroll={(e) => {
        setScrollTop(e.currentTarget.scrollTop);
      }}
    >
      <div
        style={{
          height: `${numberOfItems * itemHeight}px`,
          position: "relative",
        }}
      >
        {visibleItems}
      </div>
    </div>
  );
}

type ListItemProps = {
  user: User;
  index: number;
};

function ListItem({ user, index }: ListItemProps) {
  if (!user) return null;

  return (
    <div
      style={{
        position: "absolute",
        top: `${index * itemHeight}px`,
        left: 0,
        right: 0,
        height: `${itemHeight}px`,
        display: "flex",
        alignItems: "center",
        gap: "12px",
        padding: "10px",
        borderBottom: "1px solid #ddd",
        background: index % 2 === 0 ? "#f5f5f5" : "#ffffff",
      }}
    >
      <img
        alt={user.name}
        style={{
          width: "45px",
          height: "45px",
          borderRadius: "50%",
        }}
      />

      <div>
        <h3 style={{ margin: 0 }}>{user.name}</h3>
        <p style={{ margin: 0, fontSize: "14px", color: "gray" }}>
          {user.email}
        </p>
      </div>
    </div>
  );
}