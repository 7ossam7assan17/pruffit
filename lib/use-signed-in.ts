"use client";

import { useEffect, useState } from "react";

import { myAccess } from "./access";
import { supabase } from "./supabase";

export type AuthState = "checking" | "in" | "out";

// Whether there is an account behind this browser. A live session counts even
// when the access call fails, so a slow network never locks a signed-in learner
// out of their own plan.
export function useSignedIn(): AuthState {
  const [state, setState] = useState<AuthState>("checking");

  useEffect(() => {
    let lebt = true;
    const setze = (next: AuthState) => {
      if (lebt) setState(next);
    };
    void (async () => {
      const sb = supabase();
      if (sb) {
        try {
          const { data } = await sb.auth.getSession();
          if (data.session) {
            setze("in");
            return;
          }
        } catch {
          // fall through to the access call
        }
      }
      try {
        const access = await myAccess();
        setze(access.signedIn ? "in" : "out");
      } catch {
        setze("out");
      }
    })();
    return () => {
      lebt = false;
    };
  }, []);

  return state;
}
