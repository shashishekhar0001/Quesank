import fitz  # PyMuPDF
import re
from typing import List, Dict, Any

def extract_questions_from_pdf(pdf_bytes: bytes) -> List[Dict[str, Any]]:
    doc = fitz.open(stream=pdf_bytes, filetype="pdf")
    full_text = ""
    for page in doc:
        full_text += page.get_text("text") + "\n"
        
    return parse_text_into_questions(full_text)

def parse_text_into_questions(text: str) -> List[Dict[str, Any]]:
    questions = []
    
    # Very lenient split: matches "1.", "1)", "Q1:", "Question 1:" at the start of lines
    blocks = re.split(r'(?im)^(?:\s*)(?:Q(?:uestion)?\s*\d+[\.\):]?|\d+[\.\)])\s+', text)
    
    # If no blocks were found using the strict start of line check, try a fallback anywhere in text
    if len(blocks) <= 1:
        blocks = re.split(r'(?i)(?:Q(?:uestion)?\s*\d+[\.\):]?|\d+[\.\)])\s+', text)
        
    for block in blocks:
        block = block.strip()
        if len(block) < 10:
            continue
            
        opt_a = re.search(r'(?is)(?:^|\s)(?:A[\.\)]|\(A\))\s+(.+?)(?=(?:^|\s)(?:B[\.\)]|\(B\))|$)', block)
        opt_b = re.search(r'(?is)(?:^|\s)(?:B[\.\)]|\(B\))\s+(.+?)(?=(?:^|\s)(?:C[\.\)]|\(C\))|$)', block)
        opt_c = re.search(r'(?is)(?:^|\s)(?:C[\.\)]|\(C\))\s+(.+?)(?=(?:^|\s)(?:D[\.\)]|\(D\))|$)', block)
        opt_d = re.search(r'(?is)(?:^|\s)(?:D[\.\)]|\(D\))\s+(.+?)(?=(?:^|\s)(?:(?:Answer|Ans|Correct Answer|Explanation|Exp|Solution)\s*[:\-])|$)', block)
        
        ans_match = re.search(r'(?im)(?:^|\s)(?:Answer|Ans|Correct Answer)\s*[:\-]?\s*([A-Da-d])', block)
        
        # Match Explanation, stopping before topic or difficulty
        exp_match = re.search(r'(?is)(?:^|\s)(?:Explanation|Exp|Solution)\s*[:\-]?\s*(.+?)(?=(?:^|\s)(?:Topic|Difficulty)\s*[:\-]|$)', block)
        
        # Match Topic and Difficulty
        topic_match = re.search(r'(?i)(?:^|\s)Topic\s*[:\-]?\s*(.+?)(?=(?:^|\s)Difficulty\s*[:\-]|$)', block)
        diff_match = re.search(r'(?i)(?:^|\s)Difficulty\s*[:\-]?\s*(.+)', block)
        
        if opt_a and opt_b and opt_c and opt_d and ans_match:
            question_text = block[:opt_a.start()].strip()
            if not question_text:
                continue
                
            questions.append({
                "text": question_text,
                "option_a": opt_a.group(1).strip(),
                "option_b": opt_b.group(1).strip(),
                "option_c": opt_c.group(1).strip(),
                "option_d": opt_d.group(1).strip(),
                "correct_option": ans_match.group(1).strip().upper(),
                "explanation": exp_match.group(1).strip() if exp_match else "",
                "topic": topic_match.group(1).strip() if topic_match else "General",
                "difficulty": diff_match.group(1).strip().lower() if diff_match else "normal"
            })
            
    return questions
