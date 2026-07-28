import { NextResponse } from "next/server";

export const dynamic = 'force-dynamic';

const query = `
query userProblemsSolved($username: String!) {
  matchedUser(username: $username) {
    submitStatsGlobal {
      acSubmissionNum {
        difficulty
        count
      }
    }
    profile {
      ranking
    }
    userCalendar {
      streak
    }
  }
}
`;

export async function GET() {
  try {
    const response = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "Portfolio-App-Leetcode-Fetcher",
      },
      body: JSON.stringify({
        query,
        variables: { username: "Badri1888" },
      }),
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error("Failed to fetch LeetCode stats");
    }

    const result = await response.json();
    
    if (result.errors) {
      throw new Error(result.errors[0]?.message || "GraphQL error");
    }

    const matchedUser = result.data?.matchedUser;
    if (!matchedUser) {
      throw new Error("User not found");
    }

    const submissionNum = matchedUser.submitStatsGlobal?.acSubmissionNum || [];
    
    const totalSolved = submissionNum.find((x: any) => x.difficulty === "All")?.count || 0;
    const easySolved = submissionNum.find((x: any) => x.difficulty === "Easy")?.count || 0;
    const mediumSolved = submissionNum.find((x: any) => x.difficulty === "Medium")?.count || 0;
    const hardSolved = submissionNum.find((x: any) => x.difficulty === "Hard")?.count || 0;
    const ranking = matchedUser.profile?.ranking || 0;
    const streak = matchedUser.userCalendar?.streak || 0;

    return NextResponse.json({
      status: "success",
      totalSolved,
      easySolved,
      mediumSolved,
      hardSolved,
      ranking,
      streak,
    });
  } catch (error) {
    return NextResponse.json(
      { error: "Failed to fetch LeetCode data" },
      { status: 500 }
    );
  }
}

