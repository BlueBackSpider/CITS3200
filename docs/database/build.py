import pandas as pd
import json

df_oi = pd.read_csv('db sheet.csv', low_memory=False)
df_oi.columns = df_oi.columns.str.strip()

# Force the Email Address column to lowercase
df_oi["Email Address"] = df_oi["Email Address"].str.lower()

# Combine expertises into array
df_oi["Expertise"] = df_oi[["New Expertise", "New Expertise2", "New Expertise3"]] \
    .apply(lambda row: [x for x in row if pd.notna(x) and str(x).strip() != ""], axis=1)

# Select only the relevant columns
columns_to_keep = [
    "First Name",
    "Surname",
    "Email Address",
    "School/Centre/Organisation",
    "Expertise"
]
df_new = df_oi[columns_to_keep]

# Convert to JSON 
json_str = df_new.to_json(orient="records")

