import sys
import asyncio
from backend.pdf_processor.extractor import parse_text_into_questions
from backend.database.config import AsyncSessionLocal
from backend.database import models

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
"""

async def main():
    questions = parse_text_into_questions(text)
    if not questions:
        print("No questions parsed!")
        return

    from backend.database.config import engine
    async with engine.begin() as conn:
        await conn.run_sync(models.Base.metadata.create_all)

    async with AsyncSessionLocal() as session:
        for q_data in questions:
            # We don't need a default topic since the parser grabs it!
            # The parser falls back to "General" if not found
            db_question = models.Question(**q_data)
            session.add(db_question)
        await session.commit()
    print(f"Added {len(questions)} questions")

if __name__ == "__main__":
    asyncio.run(main())
