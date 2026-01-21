const CourseInfo = {
  id: 451,
  name: "Introduction to JavaScript",
};

// The provided assignment group.
const AssignmentGroup = {
  id: 12345,
  name: "Fundamentals of JavaScript",
  course_id: 451,
  group_weight: 25,
  assignments: [
    {
      id: 1,
      name: "Declare a Variable",
      due_at: "2023-01-25",
      points_possible: 50,
    },
    {
      id: 2,
      name: "Write a Function",
      due_at: "2023-02-27",
      points_possible: 150,
    },
    {
      id: 3,
      name: "Code the World",
      due_at: "3156-11-15",
      points_possible: 500,
    },
  ],
};

// The provided learner submission data.
const LearnerSubmissions = [
  {
    learner_id: 125,
    assignment_id: 1,
    submission: {
      submitted_at: "2023-01-25",
      score: 47,
    },
  },
  {
    learner_id: 125,
    assignment_id: 2,
    submission: {
      submitted_at: "2023-02-12",
      score: 150,
    },
  },
  {
    learner_id: 125,
    assignment_id: 3,
    submission: {
      submitted_at: "2023-01-25",
      score: 400,
    },
  },
  {
    learner_id: 132,
    assignment_id: 1,
    submission: {
      submitted_at: "2023-01-24",
      score: 39,
    },
  },
  {
    learner_id: 132,
    assignment_id: 2,
    submission: {
      submitted_at: "2023-03-07",
      score: 140,
    },
  },
];

function getLearnerData(course, ag, submissions) {
  // here, we would process this data to achieve the desired result.
  const result = [
    {
      id: 125,
      avg: 0.985, // (47 + 150) / (50 + 150)
      1: 0.94, // 47 / 50
      2: 1.0, // 150 / 150
    },
    {
      id: 132,
      avg: 0.82, // (39 + 125) / (50 + 150)
      1: 0.78, // 39 / 50
      2: 0.833, // late: (140 - 15) / 150
    },
  ];

  return result;
}

let result = getLearnerData(CourseInfo, AssignmentGroup, LearnerSubmissions);

console.log(result);

function getLearnerData(course, assignment_group, submissions) {
  if (course.id !== assignment_group.course_id) {
    throw new Error("The AssignmentGroup does not belong to this course");
  }

  let current_time = new Date();
  let learners = {};

  for (let assignment of assignment_group.assignments) {
    let due_date = new Date(assignment.due_at);

    if (due_date > current_time) {
      continue;
    }

    for (let submission of submissions) {
      if (submission.assignment_id !== assignment.id) {
        continue;
      }

      let learner_id = submission.learner_id;

      if (!learners[learner_id]) {
        learners[learner_id] = {
          id: learner_id,
          totalPoints: 0,
          scoredPoints: 0,
        };
      }

      let score = submission.submission.score;
      let submitted_at = new Date(submission.submission.submitted_at);

      if (submitted_at > due_date) {
        score -= assignment.points_possible * 0.1;
      }

      if (score < 0) {
        score = 0;
      }

      learners[learner_id][assignment.id] = score / assignment.points_possible;

      learners[learner_id].scoredPoints += score;
      learners[learner_id].totalPoints += assignment.points_possible;
    }
  }

  let result = [];
  for (let key in learners) {
    const learner = learners[key];
    learner.avg = learner.scoredPoints / learner.totalPoints;

    const new_entry = {};
    for (let data in learner) {
      if (data !== "scoredPoints" && data !== "totalPoints") {
        new_entry[data] = learner[data];
      }
    }

    result.push(new_entry);
  }

  return result;
}

console.log(getLearnerData(CourseInfo, AssignmentGroup, LearnerSubmissions));
