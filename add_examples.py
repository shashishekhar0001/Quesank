import urllib.request
import json
import time

text = """Question 1:
What is the time complexity of Binary Search?

A. O(n)
B. O(log n)
C. O(n log n)
D. O(1)

Answer: B
Explanation: Binary search divides the array into half each time, so time complexity is O(log n).

Topic: DSA
Difficulty: Easy


Question 2:
Which AWS service is used for object storage?

A. EC2
B. S3
C. RDS
D. Lambda

Answer: B
Explanation: Amazon S3 is used for object storage and storing files.

Topic: AWS
Difficulty: Easy
Question 3

Which sorting algorithm is fastest on average?

A. Bubble Sort
B. Selection Sort
C. Quick Sort
D. Insertion Sort

Answer: C
Explanation: Quick sort has average time complexity O(n log n), making it fastest on average.
Topic: DSA
Difficulty: Easy

Question 4

Which traversal uses a queue?

A. DFS
B. BFS
C. Inorder
D. Postorder

Answer: B
Explanation: BFS uses a queue to traverse level by level.
Topic: DSA
Difficulty: Easy

Question 5

What data structure is used in recursion?

A. Queue
B. Stack
C. Heap
D. Graph

Answer: B
Explanation: Recursion uses the call stack.
Topic: DSA
Difficulty: Easy

Question 6

Which of the following is not a linear data structure?

A. Array
B. Stack
C. Queue
D. Tree

Answer: D
Explanation: Tree is a non-linear data structure.
Topic: DSA
Difficulty: Easy

Question 7

What is the worst-case time complexity of Quick Sort?

A. O(n log n)
B. O(n)
C. O(n²)
D. O(log n)

Answer: C
Explanation: Worst case occurs when pivot selection is poor.
Topic: DSA
Difficulty: Medium

Question 8

Which algorithm is used to find shortest path?

A. Kruskal
B. Prim
C. Dijkstra
D. DFS

Answer: C
Explanation: Dijkstra algorithm finds shortest path in weighted graph.
Topic: DSA
Difficulty: Medium

Question 9

Which data structure is used for BFS?

A. Stack
B. Queue
C. Tree
D. Heap

Answer: B
Explanation: BFS uses queue.
Topic: DSA
Difficulty: Easy

Question 10

Which of the following is a stable sorting algorithm?

A. Quick Sort
B. Heap Sort
C. Merge Sort
D. Selection Sort

Answer: C
Explanation: Merge sort is stable.
Topic: DSA
Difficulty: Medium

DBMS
Question 11

What does SQL stand for?

A. Structured Query Language
B. Simple Query Language
C. Sequential Query Language
D. System Query Language

Answer: A
Explanation: SQL stands for Structured Query Language.
Topic: DBMS
Difficulty: Easy

Question 12

Which normal form removes partial dependency?

A. 1NF
B. 2NF
C. 3NF
D. BCNF

Answer: B
Explanation: 2NF removes partial dependency.
Topic: DBMS
Difficulty: Medium

Question 13

Which key uniquely identifies a record?

A. Foreign Key
B. Primary Key
C. Candidate Key
D. Super Key

Answer: B
Explanation: Primary key uniquely identifies each record.
Topic: DBMS
Difficulty: Easy

Question 14

Which join returns matching rows only?

A. Left Join
B. Right Join
C. Inner Join
D. Full Join

Answer: C
Explanation: Inner join returns matching rows.
Topic: DBMS
Difficulty: Easy

Question 15

Which database is NoSQL?

A. MySQL
B. PostgreSQL
C. MongoDB
D. Oracle

Answer: C
Explanation: MongoDB is NoSQL database.
Topic: DBMS
Difficulty: Easy

OS
Question 16

Which scheduling algorithm gives minimum average waiting time?

A. FCFS
B. SJF
C. Round Robin
D. Priority

Answer: B
Explanation: SJF gives minimum average waiting time.
Topic: OS
Difficulty: Medium

Question 17

What is a deadlock?

A. CPU idle state
B. Process waiting forever
C. Fast execution
D. Memory allocation

Answer: B
Explanation: Deadlock occurs when processes wait forever for resources.
Topic: OS
Difficulty: Easy

Question 18

Which memory is fastest?

A. RAM
B. Cache
C. HDD
D. SSD

Answer: B
Explanation: Cache memory is fastest.
Topic: OS
Difficulty: Easy

Question 19

What is paging?

A. Memory allocation
B. Process scheduling
C. Deadlock
D. File system

Answer: A
Explanation: Paging is memory management technique.
Topic: OS
Difficulty: Medium

Question 20

Which is not an OS?

A. Linux
B. Windows
C. Oracle
D. MacOS

Answer: C
Explanation: Oracle is a database, not an OS.
Topic: OS
Difficulty: Easy

Computer Networks
Question 21

What does IP stand for?

A. Internet Protocol
B. Internal Protocol
C. Interconnect Protocol
D. Internet Process

Answer: A
Explanation: IP stands for Internet Protocol.
Topic: CN
Difficulty: Easy

Question 22

Which layer is responsible for routing?

A. Transport
B. Network
C. Data Link
D. Physical

Answer: B
Explanation: Network layer handles routing.
Topic: CN
Difficulty: Easy

Question 23

HTTP works on which port?

A. 21
B. 25
C. 80
D. 443

Answer: C
Explanation: HTTP uses port 80.
Topic: CN
Difficulty: Easy

Question 24

Which protocol is used for secure web browsing?

A. HTTP
B. FTP
C. HTTPS
D. SMTP

Answer: C
Explanation: HTTPS is secure HTTP.
Topic: CN
Difficulty: Easy

Question 25

DNS is used for?

A. Email
B. IP to domain
C. Domain to IP
D. File transfer

Answer: C
Explanation: DNS converts domain name to IP address.
Topic: CN
Difficulty: Easy

AWS
Question 26

Which AWS service is used for virtual servers?

A. S3
B. EC2
C. RDS
D. Lambda

Answer: B
Explanation: EC2 provides virtual servers.
Topic: AWS
Difficulty: Easy

Question 27

Which AWS service is serverless?

A. EC2
B. RDS
C. Lambda
D. EBS

Answer: C
Explanation: Lambda is serverless compute.
Topic: AWS
Difficulty: Easy

Question 28

Which AWS service is object storage?

A. S3
B. EC2
C. EFS
D. RDS

Answer: A
Explanation: S3 is object storage.
Topic: AWS
Difficulty: Easy

Question 29

Which AWS service is used for database?

A. EC2
B. S3
C. RDS
D. IAM

Answer: C
Explanation: RDS is managed database service.
Topic: AWS
Difficulty: Easy

Question 30

IAM is used for?

A. Storage
B. Compute
C. Access Control
D. Networking

Answer: C
Explanation: IAM manages users and permissions.
Topic: AWS
Difficulty: Easy
"""

def add():
    time.sleep(3) # wait for uvicorn reload
    req = urllib.request.Request("http://127.0.0.1:8000/upload/text", method="POST")
    req.add_header('Content-Type', 'application/json')
    data = json.dumps({"topic": "General", "text": text}).encode('utf-8')
    try:
        response = urllib.request.urlopen(req, data=data)
        print("Status:", response.status)
        print("Body:", response.read().decode('utf-8'))
    except Exception as e:
        print("Error:", e)

if __name__ == "__main__":
    add()
