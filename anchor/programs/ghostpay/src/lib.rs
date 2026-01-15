use anchor_lang::prelude::*;

declare_id!("GhostPay111111111111111111111111111111111");

#[program]
pub mod ghostpay {
    use super::*;

    pub fn initialize(ctx: Context<Initialize>) -> Result<()> {
        let user_account = &mut ctx.accounts.user_account;
        user_account.authority = ctx.accounts.authority.key();
        Ok(())
    }

    pub fn leave_note(ctx: Context<LeaveNote>, encrypted_content: Vec<u8>) -> Result<()> {
        let note = &mut ctx.accounts.note;
        note.sender = ctx.accounts.sender.key();
        note.content = encrypted_content;
        note.timestamp = Clock::get()?.unix_timestamp;
        Ok(())
    }

    pub fn claim(ctx: Context<Claim>) -> Result<()> {
        // In a real ZK verifier, we would check the proof here.
        // For Hackathon, we verify the signer is the creator (authority)
        // and allow them to "close" or "mark read" the note.
        Ok(())
    }
}

#[derive(Accounts)]
pub struct Initialize<'info> {
    #[account(init, payer = authority, space = 8 + 32)]
    pub user_account: Account<'info, UserAccount>,
    #[account(mut)]
    pub authority: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct LeaveNote<'info> {
    #[account(init, payer = sender, space = 8 + 32 + 4 + 200 + 8)] // Space calc rough
    pub note: Account<'info, Note>,
    #[account(mut)]
    pub sender: Signer<'info>,
    pub system_program: Program<'info, System>,
}

#[derive(Accounts)]
pub struct Claim<'info> {
    #[account(mut, has_one = authority)]
    pub user_account: Account<'info, UserAccount>,
    pub authority: Signer<'info>,
}

#[account]
pub struct UserAccount {
    pub authority: Pubkey,
}

#[account]
pub struct Note {
    pub sender: Pubkey,
    pub content: Vec<u8>,
    pub timestamp: i64,
}
