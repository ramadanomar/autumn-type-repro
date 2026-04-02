"use client";

import type { Customer, Plan } from "autumn-js";
import { useCustomer, useListPlans } from "autumn-js/react";

// TEST 1: Assign react-sourced Customer to SDK Customer type
function AcceptSdkCustomer(customer: Customer) {
  return customer;
}

// TEST 2: Assign react-sourced Plan[] to SDK Plan[] type
function AcceptSdkPlans(plans: Plan[]) {
  return plans;
}

export function Repro() {
  const { data: customer } = useCustomer();
  const { data: plans } = useListPlans();

  // These lines should compile but don't — Customer/Plan from autumn-js/react
  // is treated as incompatible with Customer/Plan from autumn-js
  if (customer) {
    AcceptSdkCustomer(customer);
  }

  if (plans) {
    AcceptSdkPlans(plans);
  }

  // TEST 3: Direct assignment
  const typed: Customer | undefined = customer ?? undefined;

  return <div>Repro</div>;
}
