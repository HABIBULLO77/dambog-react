import React, { ReactNode, useEffect, useState } from "react";
import { Member } from "../../lib/types/member";
import { GlobalContext } from "../hooks/useGlobals";
import MemberService from "../services/MemberService";

const ContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Show the saved member right away, then confirm it with the server
  const [authMember, setAuthMember] = useState<Member | null>(
    localStorage.getItem("memberData")
      ? JSON.parse(localStorage.getItem("memberData") as string)
      : null
  );

  const [orderBuilder, setOrderBuilder] = useState<Date>(new Date());

  useEffect(() => {
    // The accessToken cookie is httpOnly (not readable from JavaScript),
    // so ask the server whether the login is still valid.
    if (!localStorage.getItem("memberData")) return;

    const member = new MemberService();
    member
      .getMemberDetail()
      .then((data) => {
        localStorage.setItem("memberData", JSON.stringify(data));
        setAuthMember(data);
      })
      .catch(() => {
        // Token expired or missing: log out on the client side too
        localStorage.removeItem("memberData");
        setAuthMember(null);
      });
  }, []);

  return (
    <GlobalContext.Provider
      value={{ authMember, setAuthMember, orderBuilder, setOrderBuilder }}
    >
      {children}
    </GlobalContext.Provider>
  );
};

export default ContextProvider;
