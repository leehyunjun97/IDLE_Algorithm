// 1. 행렬의 덧셈
// function solution(arr1, arr2) {
//   const answer = [];
//   for (let i = 0; i < arr1.length; i++) {
//     const temp = [];
//     for (let j = 0; j < arr1[0].length; j++) {
//       temp.push(arr1[i][j] + arr2[i][j]);
//     }
//     answer.push(temp);
//   }
//   return answer;
// }

// console.log(
//   solution(
//     [
//       [1, 2],
//       [2, 3],
//     ],
//     [
//       [3, 4],
//       [5, 6],
//     ]
//   )
// );

// 2. 푸드파이트 대회
// 1대1 대결
// 음식은 일렬로 배치
// 각 선수 좌, 우 맨 끝에서 시작
// 두 선수가 먹는 음식 양, 종류가 같아야됌
// 칼로리가 적은 음식부터 담긴다.
// 음식을 나누고 나머지는 버림
// food[0]은 항상 1
// food[i]는 i번 음식의 수

// ex ) 입력 food = [1, 3, 4, 6];
// 출력 result = "1223330333221";
// food 0번 인덱스는 항상 1
// food 1번 음식의 갯수는 3개 (홀 수개라서 하나 버려짐)
// food 2번 음식의 갯수는 4개
// food 3번 음식의 갯수는 6개
// 편의상 3번 음식부터 둔다면 ( 3330333 )
// 2번 음식 ( 22333033322 )
// 1번 음식 ( 1223330333221 )

// function solution(food) {
//   let answer = '0';

//   // 몇 종류의 음식이 있는지 셈
//   for (let i = food.length - 1; i >= 0; i--) {
//     // 음식의 개수가 짝수일 경우
//     if (food[i] % 2 === 0) {
//       // 반으로 나눠서 각 옆에 붙여줌
//       for (let j = 0; j < food[i] / 2; j++) {
//         answer = i + answer + i;
//       }
//       // 음식의 개수가 홀수일 경우
//     } else {
//       // 음식의 개수를 하나 빼 짝수로 맞혀준 뒤 각 옆에 붙여줌
//       for (let j = 0; j < (food[i] - 1) / 2; j++) {
//         answer = i + answer + i;
//       }
//     }
//   }

//   return answer;
// }

// console.log(solution([1, 3, 4, 6]));
// console.log(solution([1, 7, 1, 2]));

// 3. 수포자
// 같은 패턴으로 문제 찍기
// 가장 많이 맞춘 사람 출력

// function solution(answers) {
//   const answer = [];
//   // 학생들의 찍는 방식 ( 반복 )
//   const person = [
//     [1, 2, 3, 4, 5],
//     [2, 1, 2, 3, 2, 4, 2, 5],
//     [3, 3, 1, 1, 2, 2, 4, 4, 5, 5],
//   ];
//   // 학생들의 점수
//   const count = [0, 0, 0];

//   // 문제 개수만큼 반복 [...1, 2, 3, 4, 5]
//   for (let i = 0; i < answers.length; i++) {
//     // [...1,2,3,4,5]
//     // 만약 문제 개수가 100문제이고 현재 인덱스 i가 95일 때
//     // 95 % 5 ( 학생이 반복해서 찍는 패턴의 길이 ) = 0 (번째 인덱스를 구함)
//     // answers[95]는 1이고, 학생이 찍는 패턴의 0번째 인덱스값은 1이기때문에
//     // count[0] += 1
//     if (answers[i] === person[0][i % 5]) count[0]++;

//     // 2번 학생
//     if (answers[i] === person[1][i % 8]) count[1]++;
//     // 3번 학생
//     if (answers[i] === person[2][i % 10]) count[2]++;
//   }

//   // 가장 많이 맞춘사람
//   let max = count[0];
//   for (let i = 1; i <= 2; i++) {
//     if (max < count[i]) max = count[i];
//   }

//   // 동률이 나올 수 있으므로
//   for (let i = 0; i < 3; i++) {
//     if (count[i] === max) answer.push(i + 1);
//   }
//   return answer;
// }

// console.log(solution([1, 3, 2, 4, 2]));

// 4. 완주하지 못한 선수
function solution(participant, completion) {
  let answer = '';

  const persons = {};

  // 동명이인이 있으면 count 2~
  for (let i = 0; i < participant.length; i++) {
    const person = participant[i];
    if (persons[person]) {
      persons[person]++;
    } else {
      persons[person] = 1;
    }
  }

  // 완주했는지 확인
  for (let i = 0; i < completion.length; i++) {
    const person = completion[i];
    if (persons[person]) persons[person]--;
  }

  for (person in persons) {
    if (persons[person]) answer = person;
  }

  return answer;
}

console.log(solution(['leo', 'kiki', 'eden'], ['eden', 'kiki']));
